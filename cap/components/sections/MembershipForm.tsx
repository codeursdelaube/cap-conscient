"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { CheckCircle2, HeartHandshake, Loader2, Send, ShieldCheck, Users } from "lucide-react";
import { pillars } from "@/data/pillars";

type EngagementType = "adhesion" | "benevolat";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? "";

export function MembershipForm() {
  const [type, setType] = useState<EngagementType>("benevolat");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState("");
  const [domain, setDomain] = useState(pillars[0]?.title ?? "");
  const [availability, setAvailability] = useState("Week-ends");
  const [motivation, setMotivation] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const recaptchaRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Sync tab with URL hash (#adhesion / #benevolat)
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#benevolat") {
        setType("benevolat");
      } else if (window.location.hash === "#adhesion") {
        setType("adhesion");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Render Google reCAPTCHA v2 checkbox widget once api.js is ready
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || !recaptchaReady || !recaptchaRef.current) return;
    if (widgetIdRef.current !== null || !window.grecaptcha?.ready) return;

    window.grecaptcha.ready(() => {
      if (!recaptchaRef.current || widgetIdRef.current !== null || !window.grecaptcha?.render) {
        return;
      }
      widgetIdRef.current = window.grecaptcha.render(recaptchaRef.current, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token: string) => {
          setRecaptchaToken(token);
          setError(null);
        },
        "expired-callback": () => {
          setRecaptchaToken("");
        },
        "error-callback": () => {
          setRecaptchaToken("");
          setError("Erreur de chargement du reCAPTCHA. Veuillez actualiser.");
        },
      });
    });
  }, [recaptchaReady]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
      setError("Veuillez cocher la case « Je ne suis pas un robot » (reCAPTCHA).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/membership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          fullName,
          email,
          phone,
          city,
          profession,
          domain,
          availability,
          motivation,
          recaptchaToken,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Une erreur est survenue lors de l'envoi.");
        setLoading(false);
        return;
      }

      setSuccess(
        type === "adhesion"
          ? "Votre demande d'adhésion a bien été enregistrée ! Notre secrétariat vous contactera très prochainement."
          : "Votre candidature de bénévole a bien été enregistrée ! Merci pour votre engagement."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setCity("");
      setProfession("");
      setMotivation("");
      setRecaptchaToken("");
      if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
        window.grecaptcha.reset(widgetIdRef.current);
      }
    } catch {
      setError("Impossible de contacter le serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      id="inscription"
      className="bg-white rounded-2xl border border-[#06241A]/10 shadow-sm p-7 md:p-10"
    >
      {RECAPTCHA_SITE_KEY && (
        <Script
          src="https://www.google.com/recaptcha/api.js?render=explicit&hl=fr"
          strategy="afterInteractive"
          onLoad={() => setRecaptchaReady(true)}
        />
      )}

      {/* Anchors for smooth navigation from cards */}
      <span id="adhesion" className="block -mt-24 pt-24" aria-hidden="true" />
      <span id="benevolat" className="block -mt-24 pt-24" aria-hidden="true" />

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
        <div>
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.35em] uppercase mb-2">
            Rejoindre CAP CONSCIENT
          </p>
          <h2 className="font-serif text-3xl text-[#06241A]">
            Formulaire d&apos;adhésion &amp; de bénévolat
          </h2>
          <p className="text-[#7A5A3E] font-sans text-sm mt-1">
            Renseignez vos coordonnées pour intégrer l&apos;association ou agir sur le terrain.
          </p>
        </div>

        {/* Switcher Adhésion / Bénévolat */}
        <div
          role="tablist"
          aria-label="Type d'engagement"
          className="inline-flex rounded-full bg-[#F5EEDC] p-1 border border-[#06241A]/10 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={type === "adhesion"}
            onClick={() => {
              setType("adhesion");
              setError(null);
            }}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-sans font-semibold transition-all cursor-pointer ${
              type === "adhesion"
                ? "bg-[#06241A] text-[#F5EEDC] shadow-sm"
                : "text-[#06241A] hover:text-[#7A5A3E]"
            }`}
          >
            <Users className="w-4 h-4" />
            Adhésion
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={type === "benevolat"}
            onClick={() => {
              setType("benevolat");
              setError(null);
            }}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-sans font-semibold transition-all cursor-pointer ${
              type === "benevolat"
                ? "bg-[#06241A] text-[#F5EEDC] shadow-sm"
                : "text-[#06241A] hover:text-[#7A5A3E]"
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            Bénévolat
          </button>
        </div>
      </div>

      {success && (
        <div className="mb-8 rounded-xl border border-[#06241A]/20 bg-[#06241A]/5 p-5 flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#06241A] shrink-0 mt-0.5" />
          <p className="font-sans text-sm text-[#06241A]">{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Honeypot anti-bot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="member-fullname"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Nom et prénoms *
            </label>
            <input
              id="member-fullname"
              type="text"
              required
              placeholder="Ex: Kossi Mensah"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="member-phone"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Téléphone / WhatsApp *
            </label>
            <input
              id="member-phone"
              type="tel"
              required
              placeholder="Ex: +228 90 00 00 00"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="member-email"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Adresse e-mail *
            </label>
            <input
              id="member-email"
              type="email"
              required
              placeholder="vous@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="member-city"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Ville / Quartier
            </label>
            <input
              id="member-city"
              type="text"
              placeholder="Ex: Lomé — Adidogomé"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="member-profession"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Profession / Compétences
            </label>
            <input
              id="member-profession"
              type="text"
              placeholder="Ex: Enseignant, infirmier, étudiant, communication..."
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="member-domain"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Domaine d&apos;intérêt
            </label>
            <select
              id="member-domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:outline-none focus:border-[#D4AF37]"
            >
              {pillars.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title}
                </option>
              ))}
              <option value="Tous les domaines">Tous les domaines</option>
            </select>
          </div>
        </div>

        {type === "benevolat" && (
          <div>
            <label
              htmlFor="member-availability"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Disponibilité
            </label>
            <select
              id="member-availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="Week-ends">Week-ends</option>
              <option value="En semaine">En semaine</option>
              <option value="Missions ponctuelles">Missions ponctuelles</option>
              <option value="Régulière">Régulière</option>
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="member-motivation"
            className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
          >
            Motivation / Message
          </label>
          <textarea
            id="member-motivation"
            rows={3}
            placeholder="Dites-nous brièvement comment vous souhaitez contribuer..."
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Google reCAPTCHA v2 */}
        {RECAPTCHA_SITE_KEY && (
          <div className="pt-1">
            <div ref={recaptchaRef} />
          </div>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-sans text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
          <p className="inline-flex items-center gap-2 text-xs font-sans text-[#7A5A3E]">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            Formulaire protégé par Google reCAPTCHA.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#06241A] text-[#F5EEDC] px-8 py-3.5 font-sans font-semibold text-sm hover:bg-[#0B3326] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                {type === "adhesion"
                  ? "Envoyer ma demande d'adhésion"
                  : "Envoyer ma candidature bénévole"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
