"use client";
import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Une erreur est survenue lors de l'envoi.");
        return;
      }

      setSuccess("Merci pour votre message ! Notre équipe vous répondra dans les plus brefs délais.");
      setFullName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Impossible de contacter le serveur. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[#06241A]/10 bg-white p-7 shadow-sm md:p-9">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#7A5C0F] mb-2">
        Écrivez-nous
      </p>
      <h2 className="font-serif text-3xl font-bold text-[#06241A] mb-6">
        Envoyer un message
      </h2>

      {success && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#06241A]/20 bg-[#06241A]/5 p-4">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#06241A] mt-0.5" />
          <p className="font-sans text-sm text-[#06241A]">{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullname"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]"
            >
              Nom complet *
            </label>
            <input
              id="contact-fullname"
              type="text"
              required
              placeholder="Votre nom"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]"
            >
              Téléphone
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="+228 90 00 00 00"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]"
            >
              E-mail *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="vous@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]"
            >
              Objet
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="Partenariat, question..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#06241A]"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            placeholder="Comment pouvons-nous vous aider ?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-[#06241A]/15 bg-[#F8F5EE] px-4 py-3 font-sans text-sm text-[#06241A] placeholder:text-[#7A5A3E]/60 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#06241A] px-8 py-3.5 font-sans text-sm font-semibold text-[#F5EEDC] transition-colors hover:bg-[#0B3326] disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Envoyer le message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
