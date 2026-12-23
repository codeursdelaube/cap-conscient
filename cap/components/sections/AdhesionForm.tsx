"use client";
import { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Mail,
  MessageCircle,
  Users,
  X,
} from "lucide-react";
import { pillars } from "@/data/pillars";
import { STANDARD_PROFESSIONS } from "@/data/professions";
import { siteConfig } from "@/data/site";
import { saveRegistration } from "@/lib/save-registration";

export function AdhesionForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState("");
  const [professionModalOpen, setProfessionModalOpen] = useState(false);
  const [domain, setDomain] = useState(pillars[0]?.title ?? "");
  const [motivation, setMotivation] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [paymentNotice, setPaymentNotice] = useState(false);

  useEffect(() => {
    if (!professionModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfessionModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [professionModalOpen]);

  function validate(): boolean {
    setError(null);
    setSuccess(null);

    if (fullName.trim().length < 2) {
      setError("Veuillez saisir votre nom et prénoms.");
      return false;
    }
    if (phone.trim().length < 6) {
      setError("Veuillez saisir un numéro de téléphone / WhatsApp valide.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Veuillez saisir une adresse e-mail valide.");
      return false;
    }
    return true;
  }

  function buildMessage(): string {
    return [
      "Bonjour CAP CONSCIENT,",
      "Je souhaite soumettre ma demande d'adhésion.",
      "",
      `Nom et prénoms : ${fullName.trim()}`,
      `Téléphone / WhatsApp : ${phone.trim()}`,
      `E-mail : ${email.trim()}`,
      city.trim() ? `Ville / Quartier : ${city.trim()}` : null,
      profession ? `Profession / Activité : ${profession}` : null,
      `Domaine souhaité : ${domain}`,
      motivation.trim() ? `Motivation : ${motivation.trim()}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
  }

  async function submitRegistration(destination: "whatsapp" | "email") {
    if (!validate()) return;
    setSaving(true);
    const whatsappWindow = destination === "whatsapp" ? window.open("about:blank", "_blank") : null;
    if (whatsappWindow) whatsappWindow.opener = null;
    try {
      await saveRegistration({ type: "adhesion", fullName, email, phone, city, profession, domain, motivation });
      if (destination === "whatsapp") {
        const url = `${siteConfig.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
        if (whatsappWindow) whatsappWindow.location.href = url;
        else window.open(url, "_blank", "noopener,noreferrer");
        setSuccess("Votre demande est enregistrée. WhatsApp s'ouvre pour que vous puissiez envoyer le message.");
      } else {
        const subject = encodeURIComponent(`Demande d'adhésion — ${fullName.trim()}`);
        const body = encodeURIComponent(buildMessage());
        window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
        setSuccess("Votre demande est enregistrée. Votre messagerie va s'ouvrir.");
      }
    } catch (cause) {
      whatsappWindow?.close();
      setError(cause instanceof Error ? cause.message : "L'enregistrement a échoué. Réessayez.");
    } finally {
      setSaving(false);
    }
  }

  function handleSendWhatsApp() { void submitRegistration("whatsapp"); }
  function handleSendEmail() { void submitRegistration("email"); }

  return (
    <div className="bg-white rounded-2xl border border-[#06241A]/10 shadow-sm p-6 sm:p-8 md:p-10">
      <div className="mb-8 flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#06241A] text-[#D4AF37]">
          <Users className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[#7A5C0F] font-sans text-xs font-semibold tracking-[0.3em] uppercase mb-1">
            Membre officiel
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#06241A]">
            Formulaire d&apos;adhésion
          </h2>
          <p className="text-[#7A5A3E] font-sans text-sm mt-1">
            Complétez vos informations puis envoyez votre demande via WhatsApp ou par e-mail.
          </p>
        </div>
      </div>

      {success && (
        <div className="mb-8 rounded-xl border border-[#06241A]/20 bg-[#06241A]/5 p-5 flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#06241A] shrink-0 mt-0.5" />
          <p className="font-sans text-sm text-[#06241A]">{success}</p>
        </div>
      )}

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="adhesion-fullname"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Nom et prénoms *
            </label>
            <input
              id="adhesion-fullname"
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
              htmlFor="adhesion-phone"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Téléphone / WhatsApp *
            </label>
            <input
              id="adhesion-phone"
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
              htmlFor="adhesion-email"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Adresse e-mail *
            </label>
            <input
              id="adhesion-email"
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
              htmlFor="adhesion-city"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Ville / Quartier
            </label>
            <input
              id="adhesion-city"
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
              htmlFor="adhesion-profession-btn"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Profession / Activité
            </label>
            <button
              id="adhesion-profession-btn"
              type="button"
              onClick={() => setProfessionModalOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 text-left font-sans text-sm transition-colors hover:border-[#D4AF37] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              <span className={profession ? "text-[#06241A]" : "text-[#7A5A3E]/70"}>
                {profession || "Choisir votre profession..."}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#7A5A3E]" />
            </button>
          </div>

          <div>
            <label
              htmlFor="adhesion-domain"
              className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
            >
              Domaine souhaité
            </label>
            <select
              id="adhesion-domain"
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

        <div>
          <label
            htmlFor="adhesion-motivation"
            className="block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A] mb-2"
          >
            Pourquoi souhaitez-vous adhérer ?
          </label>
          <textarea
            id="adhesion-motivation"
            rows={3}
            placeholder="Partagez brièvement vos motivations..."
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-sans text-red-700">
            {error}
          </p>
        )}

        {paymentNotice && (
          <p className="rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-4 py-3 text-sm font-sans text-[#06241A]">
            Le lien de paiement de la cotisation d&apos;adhésion sera bientôt disponible ici. Envoyez d&apos;abord votre demande via WhatsApp ou e-mail.
          </p>
        )}

        <div className="flex flex-col gap-3 pt-2">
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#06241A] text-[#F5EEDC] px-6 py-3.5 font-sans font-semibold text-sm hover:bg-[#0B3326] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              {saving ? "Enregistrement…" : "Envoyer via WhatsApp"}
            </button>

            <button
              type="button"
              onClick={handleSendEmail}
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#06241A] text-[#06241A] px-6 py-3.5 font-sans font-semibold text-sm hover:bg-[#06241A] hover:text-[#F5EEDC] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              {saving ? "Enregistrement…" : "Envoyer par e-mail"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPaymentNotice(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] text-[#06241A] px-6 py-3.5 font-sans font-bold text-sm hover:bg-[#E8C766] transition-colors cursor-pointer"
          >
            <CreditCard className="w-4 h-4" />
            Payer l&apos;adhésion
          </button>

          <p className="text-center text-xs font-sans text-[#7A5A3E]">
            Destinataires : {siteConfig.email} · {siteConfig.phone}
          </p>
        </div>
      </form>

      {professionModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="adhesion-profession-modal-title"
          onClick={() => setProfessionModalOpen(false)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-noir/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-[#06241A]/15 bg-[#FAF6EC] p-6 shadow-2xl md:p-7"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#06241A] text-[#D4AF37]">
                  <Briefcase className="h-4 w-4" />
                </span>
                <h3
                  id="adhesion-profession-modal-title"
                  className="font-serif text-xl font-bold text-[#06241A]"
                >
                  Sélectionner votre profession
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfessionModalOpen(false)}
                aria-label="Fermer"
                className="grid h-9 w-9 place-items-center rounded-full bg-[#06241A]/10 text-[#06241A] hover:bg-[#06241A]/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid max-h-[60vh] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {STANDARD_PROFESSIONS.map((item) => {
                const selected = profession === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setProfession(item);
                      setProfessionModalOpen(false);
                    }}
                    className={`rounded-xl border px-3.5 py-2.5 text-left font-sans text-sm transition-colors cursor-pointer ${
                      selected
                        ? "border-[#06241A] bg-[#06241A] font-semibold text-[#F5EEDC]"
                        : "border-[#06241A]/12 bg-white text-[#06241A] hover:border-[#D4AF37] hover:bg-[#F5EEDC]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
