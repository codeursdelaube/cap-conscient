"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  Heart,
  Loader2,
  Lock,
  Smartphone,
} from "lucide-react";

const PRESET_AMOUNTS = [2000, 5000, 10000, 25000, 50000];

export function DonationBox() {
  const searchParams = useSearchParams();
  const isReturn = searchParams.get("don") === "retour";
  const sessionId =
    searchParams.get("session_id") ?? searchParams.get("id") ?? "";

  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState<string>("");
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verifiedStatus, setVerifiedStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!isReturn || !sessionId) return;
    let active = true;
    fetch(`/api/donations/status?sessionId=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.data?.status) {
          setVerifiedStatus(String(json.data.status));
        }
      })
      .catch(() => {
        // Fallback: webhook handles definitive confirmation
      });
    return () => {
      active = false;
    };
  }, [isReturn, sessionId]);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  async function handleDonate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 100) {
      setError("Veuillez saisir un montant d'au moins 100 FCFA.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: effectiveAmount,
          donorName,
          donorEmail,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.checkoutUrl) {
        setError(data?.error ?? "Une erreur est survenue lors de l'initiation du don.");
        setLoading(false);
        return;
      }

      window.location.href = data.checkoutUrl;
    } catch {
      setError("Impossible de contacter le serveur. Veuillez réessayer.");
      setLoading(false);
    }
  }

  return (
    <div
      id="don"
      className="bg-white rounded-2xl border border-[#06241A]/10 shadow-sm p-7 md:p-10"
    >
      {isReturn && (
        <div className="mb-8 rounded-xl border border-[#06241A]/15 bg-[#06241A]/5 p-5 flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#06241A] shrink-0 mt-0.5" />
          <div>
            <p className="font-serif text-lg text-[#06241A]">
              Merci pour votre générosité !
            </p>
            <p className="font-sans text-sm text-[#4A3223] mt-1">
              {verifiedStatus
                ? `Statut de la session : ${verifiedStatus}. La confirmation définitive est enregistrée automatiquement via notre webhook.`
                : "Votre retour depuis SasPay a bien été enregistré. La confirmation définitive est traitée en temps réel."}
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.35em] uppercase mb-2">
            Don en ligne sécurisé
          </p>
          <h2 className="font-serif text-3xl text-[#06241A]">
            Soutenir CAP CONSCIENT
          </h2>
          <p className="text-[#7A5A3E] font-sans text-sm mt-1">
            Mobile Money (TMoney, Flooz, MTN, Moov) et carte bancaire via SasPay.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[#7A5A3E] text-xs font-sans">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EEDC] px-3 py-1.5">
            <Smartphone className="w-3.5 h-3.5 text-[#06241A]" />
            Mobile Money
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EEDC] px-3 py-1.5">
            <CreditCard className="w-3.5 h-3.5 text-[#06241A]" />
            Carte
          </span>
        </div>
      </div>

      <form onSubmit={handleDonate} className="space-y-6">
        <div>
          <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-3">
            Choisissez un montant (FCFA)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {PRESET_AMOUNTS.map((preset) => {
              const selected = !customAmount && amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmount(preset);
                    setCustomAmount("");
                    setError(null);
                  }}
                  className={`rounded-xl py-3 px-3 font-sans text-sm font-semibold border transition-all cursor-pointer ${
                    selected
                      ? "bg-[#06241A] text-[#F5EEDC] border-[#06241A] shadow-sm"
                      : "bg-[#F8F5EE] text-[#06241A] border-[#06241A]/15 hover:border-[#D4AF37]"
                  }`}
                >
                  {preset.toLocaleString("fr-FR")} F
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="custom-amount"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Autre montant (FCFA)
            </label>
            <input
              id="custom-amount"
              type="number"
              min={100}
              step={100}
              placeholder="Ex: 15000"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setError(null);
              }}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="donor-name"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Nom complet (optionnel)
            </label>
            <input
              id="donor-name"
              type="text"
              placeholder="Votre nom"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="donor-email"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              E-mail (optionnel)
            </label>
            <input
              id="donor-email"
              type="email"
              placeholder="vous@exemple.com"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-sans text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
          <p className="inline-flex items-center gap-2 text-xs font-sans text-[#7A5A3E]">
            <Lock className="w-4 h-4 text-[#D4AF37] shrink-0" />
            Paiement chiffré et redirigé vers l&apos;interface officielle SasPay.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] text-[#06241A] px-8 py-3.5 font-sans font-semibold text-sm hover:bg-[#E8C766] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Redirection vers SasPay...
              </>
            ) : (
              <>
                <Heart className="w-4 h-4" />
                Faire un don de{" "}
                {Number.isFinite(effectiveAmount) && effectiveAmount > 0
                  ? `${effectiveAmount.toLocaleString("fr-FR")} FCFA`
                  : "..."}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
