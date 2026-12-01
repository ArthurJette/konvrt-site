"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

type Offer = "operator" | "presence" | "academy" | "autre";

const OFFER_OPTIONS: Array<{ value: Offer; label: string }> = [
  { value: "autre", label: "Je ne sais pas encore" },
  { value: "operator", label: "OPERATOR — diagnostiquer & automatiser" },
  { value: "presence", label: "PRÉSENCE — site & visibilité" },
  { value: "academy", label: "ACADEMY — former mes équipes" },
];

function isKnownOffer(value: string | null): value is Offer {
  return !!value && OFFER_OPTIONS.some((o) => o.value === value);
}

const inputClass =
  "w-full rounded-xl border border-ink/[0.1] bg-white/80 px-4 py-3 text-fluid-body text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const labelClass =
  "mb-2 block text-left font-display text-sm font-medium text-ink";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const offerParam = searchParams.get("offre");
  const [offer, setOffer] = useState<Offer>(
    isKnownOffer(offerParam) ? offerParam : "autre"
  );
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      offer: String(data.get("offer") ?? "autre"),
      message: String(data.get("message") ?? ""),
      sourcePage:
        typeof window !== "undefined" ? window.location.pathname : "/",
      // Honeypot — laissé vide par un visiteur humain.
      website: String(data.get("website") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };

      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorMessage(
          json.error ?? "Une erreur est survenue. Réessayez dans un instant."
        );
        return;
      }

      setStatus("success");
      form.reset();
      setOffer("autre");
    } catch {
      setStatus("error");
      setErrorMessage("Une erreur est survenue. Réessayez dans un instant.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/[0.06] via-accent/[0.04] to-transparent p-8 text-center"
      >
        <p className="font-display text-fluid-h3 font-semibold text-ink">
          Message envoyé.
        </p>
        <p className="mt-2 text-fluid-body leading-relaxed text-muted">
          Merci — on revient vers vous rapidement, par email.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-xl rounded-2xl border border-ink/[0.08] bg-white/70 p-6 text-left backdrop-blur-sm sm:p-8"
    >
      {/* Honeypot — masqué visuellement, laissé accessible aux bots naïfs. */}
      <div aria-hidden className="absolute left-[-9999px]" tabIndex={-1}>
        <label htmlFor="website">Laisser vide</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Nom
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={200}
            autoComplete="name"
            className={inputClass}
            placeholder="Votre nom"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="vous@entreprise.fr"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="company" className={labelClass}>
          Entreprise <span className="font-normal text-muted">(optionnel)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          maxLength={200}
          autoComplete="organization"
          className={inputClass}
          placeholder="Nom de votre entreprise"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="offer" className={labelClass}>
          Ce qui vous intéresse
        </label>
        <select
          id="offer"
          name="offer"
          value={offer}
          onChange={(e) => setOffer(e.target.value as Offer)}
          className={`${inputClass} appearance-none`}
        >
          {OFFER_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className={labelClass}>
          Votre message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="Dites-nous où vous en êtes, et ce qui pourrait bouger."
        />
      </div>

      {status === "error" && errorMessage && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <div className="mt-7 flex justify-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-fluid-body font-medium text-white shadow-[0_12px_40px_-14px_rgba(79,70,229,0.6)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_20px_50px_-16px_rgba(124,58,237,0.7)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {status === "submitting" ? "Envoi…" : "Envoyer"}
          {status !== "submitting" && (
            <span
              aria-hidden
              className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
            >
              →
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
