"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, CreditCard, Heart, Loader2, Lock, Smartphone } from "lucide-react";

const PRESET_AMOUNTS = [2000, 5000, 10000, 25000];
type Network = { code: string; name: string; requiresOtp?: boolean; otpInstructions?: string };
type PaymentCountry = { code: string; name: string; currency: string; networks: Network[] };
const ATTEMPT_STORAGE_KEY = "cap-donation-idempotency-attempt";
const ACTIVE_PAYMENT_STATUSES = new Set(["PENDING", "PROCESSING", "INITIATED"]);

function isActivePaymentStatus(status?: string | null) {
  return !!status && ACTIVE_PAYMENT_STATUSES.has(status.toUpperCase());
}

async function fingerprintPaymentIntent(signature: string): Promise<string | null> {
  try {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(signature));
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  } catch {
    return null;
  }
}

const statusMessages: Record<string, string> = {
  PENDING: "Demande envoyée. Validez le paiement sur votre téléphone.",
  PROCESSING: "Paiement en cours de traitement.",
  INITIATED: "Demande de paiement envoyée.",
  SUCCESS: "Don confirmé. Merci pour votre générosité !",
  FAILED: "Le paiement a échoué. Vérifiez le numéro ou réessayez.",
  CANCELLED: "Le paiement a été annulé.",
};

export function DonationBox() {
  const [paymentMethod, setPaymentMethod] = useState<"choose" | "mobile" | "card">("choose");
  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [prepaymentOtp, setPrepaymentOtp] = useState("");
  const [countries, setCountries] = useState<PaymentCountry[]>([]);
  const [country, setCountry] = useState("");
  const [network, setNetwork] = useState("");
  const [networksLoading, setNetworksLoading] = useState(true);
  const [networksError, setNetworksError] = useState<string | null>(null);
  const attemptRef = useRef<{ key: string; signature: string } | null>(null);
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const [paymentKind, setPaymentKind] = useState<"mobile" | "card">("mobile");
  const [paymentStatus, setPaymentStatus] = useState<string | null>(null);
  const [instructions, setInstructions] = useState("");
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [hostedCheckout, setHostedCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const attemptToken = params.get("attempt");
    if (params.get("don") === "retour" && attemptToken && /^[0-9a-f-]{36}$/i.test(attemptToken)) {
      let returnedPaymentId: string | null = null;
      let returnedPaymentKind: "mobile" | "card" = "mobile";
      try {
        const stored = window.localStorage.getItem(`cap-donation:${attemptToken}`);
        if (stored) {
          try {
            const parsed = JSON.parse(stored) as { id?: unknown; kind?: unknown };
            returnedPaymentId = typeof parsed.id === "string" ? parsed.id : stored;
            returnedPaymentKind = parsed.kind === "card" ? "card" : "mobile";
          } catch { returnedPaymentId = stored; }
        }
      } catch { /* Storage may be unavailable. */ }
      if (returnedPaymentId && /^[A-Za-z0-9_.-]{1,128}$/.test(returnedPaymentId)) {
        window.setTimeout(() => {
          setPaymentId(returnedPaymentId);
          setPaymentKind(returnedPaymentKind);
          if (returnedPaymentKind === "card") setPaymentMethod("card");
          setPaymentStatus("PENDING");
          setHostedCheckout(true);
        }, 0);
      }
    }
    if (params.has("don")) window.history.replaceState({}, "", window.location.pathname);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/donations/networks", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !Array.isArray(result?.countries)) {
          throw new Error(result?.error ?? "Impossible de charger les opérateurs.");
        }
        const available = (result.countries as unknown[]).filter((item: unknown): item is PaymentCountry =>
          !!item && typeof item === "object" &&
          typeof (item as PaymentCountry).code === "string" &&
          typeof (item as PaymentCountry).name === "string" &&
          typeof (item as PaymentCountry).currency === "string" &&
          Array.isArray((item as PaymentCountry).networks),
        );
        if (active) {
          setCountries(available);
          const initialCountry = available.find((item) => item.code === "TG") ?? available[0];
          setCountry((current) => current && available.some((item) => item.code === current) ? current : initialCountry?.code ?? "");
          if (!available.length) setNetworksError("Aucun pays ou opérateur n'est disponible pour le moment.");
        }
      })
      .catch((loadError: unknown) => {
        if (active) setNetworksError(loadError instanceof Error ? loadError.message : "Impossible de charger les opérateurs.");
      })
      .finally(() => {
        if (active) setNetworksLoading(false);
      });
    return () => { active = false; };
  }, []);

  const selectedCountry = countries.find((item) => item.code === country);
  const networks = selectedCountry?.networks ?? [];
  const selectedNetwork = networks.some((item) => item.code === network) ? network : networks[0]?.code ?? "";
  const selectedNetworkInfo = networks.find((item) => item.code === selectedNetwork);
  const requiresPrepaymentOtp = selectedNetworkInfo?.requiresOtp === true;
  const currency = selectedCountry?.currency ?? "XOF";

  useEffect(() => {
    if (!paymentId || (paymentStatus && !isActivePaymentStatus(paymentStatus))) return;
    let active = true;
    let attempts = 0;
    const checkStatus = async () => {
      attempts += 1;
      try {
        const statusParam = paymentKind === "card" ? "sessionId" : "paymentId";
        const response = await fetch(`/api/donations/status?${statusParam}=${encodeURIComponent(paymentId)}`, {
          cache: "no-store",
        });
        const result = await response.json();
        if (active && response.ok && typeof result?.data?.status === "string") {
          setPaymentStatus(result.data.status);
          if (!isActivePaymentStatus(result.data.status)) {
            attemptRef.current = null;
            try { window.sessionStorage.removeItem(ATTEMPT_STORAGE_KEY); } catch { /* Storage may be unavailable. */ }
          }
        }
      } catch {
        // Keep the pending state; the donor can leave the page open and polling will retry.
      }
      if (attempts >= 75) clearInterval(timer);
    };
    const timer = setInterval(() => void checkStatus(), 4000);
    void checkStatus();
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [paymentId, paymentStatus, paymentKind]);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;
  const canStartAnotherPayment = !paymentId || !isActivePaymentStatus(paymentStatus);

  function startAnotherDonation() {
    attemptRef.current = null;
    try { window.sessionStorage.removeItem(ATTEMPT_STORAGE_KEY); } catch { /* Storage may be unavailable. */ }
    setPaymentId(null);
    setPaymentStatus(null);
    setInstructions("");
    setCheckoutUrl(null);
    setHostedCheckout(false);
    setPaymentMethod("choose");
    setError(null);
  }

  async function handleDonate(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (paymentMethod === "mobile" && !selectedNetwork) {
      setError("Choisissez un opérateur Mobile Money disponible.");
      return;
    }
    if (paymentMethod === "mobile" && requiresPrepaymentOtp && !/^\d{4,12}$/.test(prepaymentOtp.trim())) {
      setError("Saisissez le code de paiement obtenu auprès de votre opérateur.");
      return;
    }
    if (!Number.isSafeInteger(effectiveAmount) || effectiveAmount < 100) {
      setError("Veuillez saisir un montant entier d'au moins 100 FCFA.");
      return;
    }

    setLoading(true);
    const signature = JSON.stringify({ method: paymentMethod, amount: effectiveAmount, donorName, donorEmail, phone: paymentMethod === "mobile" ? phone : "", country, network: paymentMethod === "card" ? "card" : selectedNetwork, prepaymentOtp: requiresPrepaymentOtp ? prepaymentOtp.trim() : "" });
    try {
      const fingerprint = await fingerprintPaymentIntent(signature);
      const currentAttempt = attemptRef.current;
      let storedKey: string | null = null;
      if (fingerprint) {
        try {
          const storedValue = window.sessionStorage.getItem(ATTEMPT_STORAGE_KEY);
          const storedAttempt = storedValue ? JSON.parse(storedValue) as { fingerprint?: unknown; key?: unknown } : null;
          if (storedAttempt?.fingerprint === fingerprint && typeof storedAttempt.key === "string" && /^[0-9a-f-]{36}$/i.test(storedAttempt.key)) {
            storedKey = storedAttempt.key;
          }
        } catch { /* Storage may be unavailable or contain malformed data. */ }
      }
      const idempotencyKey = currentAttempt?.signature === signature
        ? currentAttempt.key
        : storedKey ?? crypto.randomUUID();
      attemptRef.current = { key: idempotencyKey, signature };
      if (fingerprint) {
        try { window.sessionStorage.setItem(ATTEMPT_STORAGE_KEY, JSON.stringify({ fingerprint, key: idempotencyKey })); } catch { /* Storage may be unavailable. */ }
      }
      const response = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: effectiveAmount, donorName, donorEmail, phone: paymentMethod === "mobile" ? phone : undefined, country, network: paymentMethod === "card" ? "card" : selectedNetwork, prepaymentOtp: requiresPrepaymentOtp ? prepaymentOtp.trim() : undefined, attemptId: idempotencyKey }),
      });
      const result = await response.json();
      if (!response.ok || typeof result?.paymentId !== "string") {
        setError(result?.error ?? "Impossible d'initier le paiement. Réessayez.");
        if (response.status === 422) {
          attemptRef.current = null;
          try { window.sessionStorage.removeItem(ATTEMPT_STORAGE_KEY); } catch { /* Storage may be unavailable. */ }
        }
        return;
      }
      setPaymentId(result.paymentId);
      setPaymentKind(paymentMethod === "card" ? "card" : "mobile");
      const returnedStatus = typeof result.status === "string" ? result.status : "PENDING";
      setPaymentStatus(returnedStatus);
      setInstructions(typeof result.instructions === "string" ? result.instructions : "");
      setCheckoutUrl(typeof result.checkoutUrl === "string" ? result.checkoutUrl : null);
      setHostedCheckout(Boolean(result.checkoutUrl));
      if (typeof result.checkoutUrl === "string") {
        try { window.localStorage.setItem(`cap-donation:${idempotencyKey}`, JSON.stringify({ id: result.paymentId, kind: paymentMethod })); } catch { /* Storage may be unavailable. */ }
        window.location.assign(result.checkoutUrl);
      }
      if (!isActivePaymentStatus(returnedStatus)) {
        attemptRef.current = null;
        try { window.sessionStorage.removeItem(ATTEMPT_STORAGE_KEY); } catch { /* Storage may be unavailable. */ }
      }
    } catch {
      setError("Impossible de contacter le serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="don" className="mx-auto max-w-2xl rounded-2xl border border-[#06241A]/10 bg-white p-7 shadow-sm md:p-10">
      <div className="mb-8">
        <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-[#7A5C0F]">Don sécurisé</p>
        <h2 className="font-serif text-3xl font-bold text-[#06241A]">Soutenir CAP CONSCIENT</h2>
        <p className="mt-1 font-sans text-sm text-[#7A5A3E]">
          Le Mobile Money se confirme sur votre téléphone et vous restez sur CAP CONSCIENT. Le paiement par carte ouvre une page sécurisée.
        </p>
      </div>

      {paymentId && paymentStatus === "SUCCESS" && (
        <section className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-8 text-center" role="status" aria-live="polite">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" aria-hidden="true" />
          <h3 className="mt-4 font-serif text-2xl font-bold text-[#06241A]">Merci pour votre don !</h3>
          <p className="mx-auto mt-2 max-w-md font-sans text-sm leading-relaxed text-[#4A3223]">
            Votre paiement est confirmÃ©. Votre soutien aide CAP CONSCIENT Ã  poursuivre ses actions. Merci de votre gÃ©nÃ©rositÃ©.
          </p>
          <button type="button" onClick={startAnotherDonation} className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#06241A] px-6 py-3 font-sans text-sm font-semibold text-[#F5EEDC] transition hover:bg-[#123B2E]">
            <Heart className="h-4 w-4" /> Faire un autre don
          </button>
        </section>
      )}

      {paymentId && paymentStatus && paymentStatus !== "SUCCESS" && (
        <div className={`mb-6 flex items-start gap-3 rounded-xl border p-5 ${paymentStatus === "SUCCESS" ? "border-emerald-200 bg-emerald-50" : "border-[#06241A]/15 bg-[#06241A]/5"}`} role="status" aria-live="polite">
          {isActivePaymentStatus(paymentStatus) ? <Loader2 className="mt-0.5 h-6 w-6 shrink-0 animate-spin text-[#7A5C0F]" /> : <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#06241A]" />}
          <div>
            <p className="font-serif text-lg text-[#06241A]">{isActivePaymentStatus(paymentStatus) && hostedCheckout ? "Paiement en cours." : statusMessages[paymentStatus] ?? "Le statut du paiement est en cours de vérification."}</p>
            {isActivePaymentStatus(paymentStatus) && <p className="mt-1 font-sans text-sm text-[#4A3223]">{hostedCheckout ? "Terminez le paiement sur la page sécurisée, puis revenez sur CAP CONSCIENT pour voir la confirmation." : "Gardez cette page ouverte et confirmez la demande sur votre téléphone."}</p>}
            {instructions && isActivePaymentStatus(paymentStatus) && <p className="mt-2 font-sans text-sm text-[#4A3223]">{instructions}</p>}
            {checkoutUrl && isActivePaymentStatus(paymentStatus) && <a href={checkoutUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-full bg-[#06241A] px-4 py-2 text-sm font-semibold text-[#F5EEDC]">Continuer le paiement sécurisé</a>}
          </div>
        </div>
      )}

      {paymentMethod === "choose" && paymentStatus !== "SUCCESS" && (
        <div className="grid gap-4 sm:grid-cols-2" aria-label="Choix du moyen de paiement">
          <button type="button" onClick={() => { setPaymentMethod("mobile"); setError(null); }} className="flex min-h-24 cursor-pointer items-center gap-4 rounded-2xl border border-[#06241A]/15 bg-[#F8F5EE] p-5 text-left transition hover:border-[#D4AF37]">
            <Smartphone className="h-7 w-7 shrink-0 text-[#7A5C0F]" />
            <span><span className="block font-semibold text-[#06241A]">Mobile Money</span><span className="mt-1 block text-sm text-[#7A5A3E]">Validez le paiement sur votre téléphone</span></span>
          </button>
          <button type="button" onClick={() => { setPaymentMethod("card"); setError(null); }} className="flex min-h-24 cursor-pointer items-center gap-4 rounded-2xl border border-[#06241A]/15 bg-[#F8F5EE] p-5 text-left transition hover:border-[#D4AF37]">
            <CreditCard className="h-7 w-7 shrink-0 text-[#7A5C0F]" />
            <span><span className="block font-semibold text-[#06241A]">Carte bancaire</span><span className="mt-1 block text-sm text-[#7A5A3E]">Paiement par carte sécurisé</span></span>
          </button>
        </div>
      )}

      {paymentMethod !== "choose" && paymentStatus !== "SUCCESS" && <form onSubmit={handleDonate} className="space-y-6">
        <button type="button" onClick={() => { setPaymentMethod("choose"); setError(null); }} className="cursor-pointer text-sm font-semibold text-[#7A5C0F] underline underline-offset-4">← Changer de moyen de paiement</button>
        <div>
          <label className="mb-3 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">Montant du don ({currency})</label>
          <div className="mb-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PRESET_AMOUNTS.map((preset) => {
              const selected = !customAmount && amount === preset;
              return (
                <button key={preset} type="button" onClick={() => { setAmount(preset); setCustomAmount(""); }}
                  className={`cursor-pointer rounded-xl border px-3 py-3 font-sans text-sm font-semibold transition-all ${selected ? "border-[#06241A] bg-[#06241A] text-[#F5EEDC] shadow-sm" : "border-[#06241A]/15 bg-[#F8F5EE] text-[#06241A] hover:border-[#D4AF37]"}`}>
                  {preset.toLocaleString("fr-FR")} {currency}
                </button>
              );
            })}
          </div>
          <input id="custom-amount" type="number" min={100} step={1} placeholder={`Autre montant en ${currency}`} value={customAmount}
            onChange={(event) => setCustomAmount(event.target.value)}
            className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:border-[#D4AF37] focus:outline-none" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="donor-country" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">Pays</label>
            <select id="donor-country" value={country} disabled={networksLoading || countries.length === 0} onChange={(event) => { setCountry(event.target.value); setPrepaymentOtp(""); setError(null); }}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:border-[#D4AF37] focus:outline-none">
              {networksLoading && <option value="">Chargement des pays...</option>}
              {countries.map((item) => <option key={item.code} value={item.code}>{item.name} ({item.currency})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="donor-name" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">Nom complet</label>
            <input id="donor-name" type="text" maxLength={120} autoComplete="name" placeholder="Votre nom" value={donorName} onChange={(event) => setDonorName(event.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:border-[#D4AF37] focus:outline-none" />
          </div>
          <div>
            <label htmlFor="donor-email" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">E-mail (optionnel)</label>
            <input id="donor-email" type="email" maxLength={254} autoComplete="email" placeholder="vous@exemple.com" value={donorEmail} onChange={(event) => setDonorEmail(event.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:border-[#D4AF37] focus:outline-none" />
          </div>
        </div>

        {paymentMethod === "mobile" && <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="donor-phone" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">Numéro Mobile Money</label>
            <input id="donor-phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="Ex. +228 90 00 00 00" value={phone} onChange={(event) => setPhone(event.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:border-[#D4AF37] focus:outline-none" />
            <p className="mt-1 font-sans text-xs text-[#7A5A3E]">Utilisez le format international avec le préfixe pays.</p>
          </div>
          <div>
            <label htmlFor="donor-network" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">Opérateur</label>
            <select id="donor-network" value={selectedNetwork} disabled={networksLoading || networks.length === 0} onChange={(event) => { setNetwork(event.target.value); setPrepaymentOtp(""); setError(null); }}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:border-[#D4AF37] focus:outline-none">
              {networksLoading && <option value="">Chargement des opérateurs...</option>}
              {!networksLoading && networks.length === 0 && <option value="">Aucun opérateur disponible</option>}
              {networks.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
            </select>
            {networksError && <p className="mt-2 font-sans text-xs text-red-700" role="alert">{networksError}</p>}
          </div>
        </div>}

        {paymentMethod === "mobile" && requiresPrepaymentOtp && (
          <div>
            <label htmlFor="donor-prepayment-otp" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]">Code de paiement opérateur</label>
            <input id="donor-prepayment-otp" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={12} value={prepaymentOtp} onChange={(event) => setPrepaymentOtp(event.target.value.replace(/\D/g, ""))} placeholder="Code obtenu sur votre téléphone" className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:border-[#D4AF37] focus:outline-none" />
            {selectedNetworkInfo?.otpInstructions && <p className="mt-1 font-sans text-xs text-[#7A5A3E]">{selectedNetworkInfo.otpInstructions.replace("{amount}", effectiveAmount.toFixed(0))}</p>}
          </div>
        )}

        {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-700" role="alert">{error}</p>}

        <div className="flex flex-col gap-3 pt-2">
          {canStartAnotherPayment && (
            <button type="submit" disabled={loading || (paymentMethod === "mobile" && (networksLoading || !selectedNetwork))} className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-8 py-4 font-sans text-sm font-bold text-[#06241A] transition-colors hover:bg-[#E8C766] disabled:opacity-60">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" />{paymentMethod === "card" ? "Ouverture du paiement..." : "Envoi de la demande..."}</> : paymentMethod === "card" ? <><CreditCard className="h-4 w-4" />Payer par carte {Number.isFinite(effectiveAmount) && effectiveAmount > 0 ? `${effectiveAmount.toLocaleString("fr-FR")} ${currency}` : ""}</> : <><Heart className="h-4 w-4" />{paymentStatus === "SUCCESS" ? "Faire un autre don" : "Faire un don"} {Number.isFinite(effectiveAmount) && effectiveAmount > 0 ? `${effectiveAmount.toLocaleString("fr-FR")} ${currency}` : ""}</>}
            </button>
          )}
          <p className="inline-flex items-center justify-center gap-2 text-center font-sans text-xs text-[#7A5A3E]">
            {paymentId && isActivePaymentStatus(paymentStatus) ? (hostedCheckout ? <CreditCard className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" /> : <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />) : <Lock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />}
            Paiement sécurisé.
          </p>
        </div>
      </form>}
    </div>
  );
}
