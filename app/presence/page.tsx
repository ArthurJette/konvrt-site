import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Site Internet PME — Conversion & visibilité IA | KONVRT",
  description:
    "Le système Présence de KONVRT : un site pensé pour convertir dès la première visite, visible sur les moteurs de recherche et compris par les intelligences artificielles (AEO), mis à jour automatiquement.",
  alternates: { canonical: "/presence" },
  openGraph: {
    title: "Site Internet PME — Conversion & visibilité IA | KONVRT",
    description:
      "Un site qui convertit dès la première visite, et une infrastructure que les moteurs de réponse IA comprennent et citent.",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const constat = [
  "Un site vitrine classique devient obsolète en quelques mois — offres, références, informations jamais mises à jour.",
  "Les prospects posent désormais leurs questions à des IA avant même d'ouvrir un moteur de recherche classique.",
  "La plupart des sites de PME ne sont pas structurés pour que ces IA les comprennent ou les citent.",
  "Résultat : des visiteurs qui ne convertissent pas, et une entreprise que les IA ne savent pas recommander.",
];

type Couche = { title: string; items: string[] };

const couches: Couche[] = [
  {
    title: "Un site pensé pour convertir",
    items: [
      "Une structure simple — une à cinq pages selon votre activité",
      "Des appels à l'action clairs, placés aux bons endroits",
      "Pensé mobile d'abord — l'essentiel du trafic PME vient du téléphone",
      "Un ton qui vous ressemble, pas du jargon générique",
    ],
  },
  {
    title: "Visible et compris par les IA",
    items: [
      "Les bases qui vous font trouver — structure, vitesse, maillage interne",
      "Une réponse directe aux questions qu'on vous pose",
      "Une structure qui vous rend citable par ChatGPT, Perplexity, Gemini",
    ],
  },
  {
    title: "Mis à jour sans effort",
    items: [
      "Quelques questions chaque mois, en quelques minutes",
      "Votre contenu, votre FAQ et votre page à propos mis à jour automatiquement",
      "Vous ne touchez à rien entre deux",
    ],
  },
  {
    title: "Une présence élargie",
    items: [
      "Votre fiche Google Business Profile",
      "Une présence dans les annuaires pertinents pour votre secteur",
      "Un suivi régulier de votre visibilité auprès des IA",
    ],
  },
];

const fonctionnement = [
  {
    label: "Appel de découverte",
    body: "Une heure pour recueillir vos offres, votre ton, votre cible, vos références. Vous ne rédigez rien.",
  },
  {
    label: "Conception & rédaction",
    body: "KONVRT conçoit et rédige votre site, en intégrant dès le départ ce qui le rend visible et compris par les IA.",
  },
  {
    label: "Mise en ligne, puis mise à jour continue",
    body: "Votre site part en ligne. Ensuite, quelques questions chaque mois suffisent à le garder à jour — le reste est automatique.",
  },
];

type QA = { question: string; answer: string };

const faq: QA[] = [
  {
    question: "Dois-je rédiger le contenu de mon site moi-même ?",
    answer:
      "Non. Vous répondez à des questions lors de l'appel de découverte — KONVRT s'occupe de toute la rédaction et de l'intégration.",
  },
  {
    question: "Qu'est-ce que l'AEO, et pourquoi c'est important maintenant ?",
    answer:
      "À mesure que les prospects posent leurs questions à des IA plutôt qu'à un moteur de recherche classique, être visible ne suffit plus — il faut être compris et cité par ces IA. L'AEO (Answer Engine Optimization) regroupe les techniques qui rendent un site lisible par elles.",
  },
  {
    question: "Dois-je faire quelque chose après la mise en ligne de mon site ?",
    answer:
      "Quelques minutes de formulaire chaque mois suffisent à garder votre présence IA à jour — le reste est automatique.",
  },
  {
    question: "Combien de pages comporte mon site ?",
    answer:
      "Entre une et cinq selon votre activité — généralement accueil, services, à propos, contact et mentions légales.",
  },
  {
    question: "Site Web remplace-t-il OPERATOR ou ACADEMY ?",
    answer:
      "Non, les trois systèmes sont complémentaires et chacun reste vendable seul. Site Web vous rend visible et convertit ; OPERATOR diagnostique et automatise vos process ; ACADEMY forme vos équipes à l'IA.",
  },
  {
    question: "KONVRT intervient-il partout en France ?",
    answer: "Oui, avec une présence particulière dans les Hauts-de-France.",
  },
  {
    question: "Combien coûte un site Présence ?",
    answer:
      "Il n'y a pas de grille tarifaire standard : ça dépend de votre activité et de ce qui est inclus. Contactez-nous pour en discuter, sans engagement.",
  },
];

function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: { "@type": "Answer", text: qa.answer },
    })),
  };
}

function presenceServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "KONVRT — Site Web",
    description:
      "Site internet pour TPE et PME : pensé pour convertir dès la première visite, visibilité renforcée sur les moteurs de recherche et les moteurs de réponse conversationnels, mise à jour automatique sans intervention.",
    provider: {
      "@type": "Organization",
      name: "KONVRT",
      url: "https://konvrt.fr",
    },
    areaServed: "FR",
  };
}

export default function PresencePage() {
  return (
    <>
      <Header />
      <main className="relative">
        {/* 1. Promesse */}
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-hero-glow"
          />
          <div className="relative mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Système Présence
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 pb-[0.1em] font-display font-semibold leading-[1.15] tracking-tightest text-ink text-fluid-h1">
                  Visible pour vos clients.{" "}
                  <span className="italic text-primary">Compris par les IA.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mx-auto mt-8 max-w-2xl text-fluid-lead leading-relaxed text-muted">
                  Un site pensé pour convertir dès la première visite — et
                  construit pour que les moteurs de réponse IA comprennent et
                  citent votre entreprise.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5">
                  <a
                    href="/?offre=presence#contact-form"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 sm:px-7 sm:py-3.5 text-fluid-body font-medium text-white shadow-[0_10px_30px_-12px_rgba(79,70,229,0.55)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_16px_40px_-14px_rgba(124,58,237,0.6)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    Demander un devis
                    <span
                      aria-hidden
                      className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href="#inclus"
                    className="text-fluid-body text-muted underline-offset-8 transition-colors hover:text-ink hover:underline"
                  >
                    Voir ce qui est inclus
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 2. Constat */}
        <section className="relative py-16 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 max-w-content bg-gradient-to-r from-transparent via-ink/10 to-transparent"
          />
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Le constat
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Ce qui change{" "}
                  <span className="text-muted">dans la façon de vous trouver.</span>
                </h2>
              </Reveal>
              <ul className="mt-10 space-y-4">
                {constat.map((line, i) => (
                  <Reveal key={line} as="li" delay={0.12 + i * 0.06}>
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary to-accent"
                      />
                      <span className="text-fluid-body leading-relaxed text-muted">
                        {line}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Objectif */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  L&rsquo;objectif
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-6 text-fluid-lead leading-relaxed text-muted">
                  Une présence digitale claire et crédible qui convertit vos
                  visiteurs — et{" "}
                  <span className="font-display font-medium text-ink">
                    une infrastructure lisible, indexable et citable par les
                    intelligences artificielles
                  </span>
                  , avant que vos concurrents n&rsquo;y pensent.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Ce qui est inclus */}
        <section
          id="inclus"
          aria-label="Ce qui est inclus"
          className="relative py-16 sm:py-28 lg:py-36"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 max-w-content bg-gradient-to-r from-transparent via-ink/10 to-transparent"
          />
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Ce qui est inclus
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Quatre couches,{" "}
                  <span className="text-muted">une seule présence.</span>
                </h2>
              </Reveal>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-2 lg:gap-6">
              {couches.map((c, i) => (
                <Reveal key={c.title} as="li" delay={0.08 + i * 0.06}>
                  <article className="group relative flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white/70 p-6 backdrop-blur-sm transition-transform duration-500 ease-out-expo hover:-translate-y-1 sm:p-8">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-white font-display text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 pb-[0.25em] font-display text-fluid-h3 font-semibold leading-[1.5] tracking-tight text-ink">
                      {c.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {c.items.map((it) => (
                        <li key={it} className="flex items-start gap-3">
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary to-accent"
                          />
                          <span className="text-fluid-body leading-relaxed text-muted">
                            {it}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Fonctionnement */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Reveal>
                  <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                    Fonctionnement
                  </span>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                    Trois étapes,
                    <br />
                    zéro effort de votre côté.
                  </h2>
                </Reveal>
              </div>
              <ul className="lg:col-span-7">
                {fonctionnement.map((step, i) => (
                  <Reveal key={step.label} as="li" delay={0.08 + i * 0.08}>
                    <div className="group relative flex items-start gap-5 border-b border-ink/[0.08] py-8 first:border-t sm:gap-7 sm:py-9">
                      <span
                        aria-hidden
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-white font-display text-sm font-semibold text-primary"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="pb-[0.25em] font-display text-fluid-h3 font-semibold leading-[1.5] tracking-tight text-ink">
                          {step.label}
                        </h3>
                        <p className="mt-3 text-fluid-body leading-relaxed text-muted">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. FAQ */}
        <section
          aria-label="Questions fréquentes — Site Web"
          className="relative py-16 sm:py-28 lg:py-36"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 max-w-content bg-gradient-to-r from-transparent via-ink/10 to-transparent"
          />
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Questions fréquentes
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Ce que l&rsquo;on nous{" "}
                  <span className="text-muted">demande sur Site Web.</span>
                </h2>
              </Reveal>

              <div className="mt-10 divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
                {faq.map((qa, i) => (
                  <Reveal key={qa.question} delay={0.08 + i * 0.05}>
                    <details className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-fluid-body font-semibold leading-snug text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                        {qa.question}
                        <span
                          aria-hidden
                          className="shrink-0 text-xl font-normal text-primary transition-transform duration-300 ease-out-expo group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 max-w-2xl text-fluid-body leading-relaxed text-muted">
                        {qa.answer}
                      </p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. CTA final */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-hero-glow opacity-90"
          />
          <div className="relative mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <h2 className="pb-[0.25em] font-display text-fluid-h1 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Prêt à être visible{" "}
                  <span className="italic text-primary">— et compris ?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mx-auto mt-6 max-w-2xl text-fluid-lead leading-relaxed text-muted">
                  Un premier échange, sans engagement, pour regarder ce qu&rsquo;il
                  faut à votre activité.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-10 flex flex-col items-center gap-5">
                  <a
                    href="/?offre=presence#contact-form"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 sm:px-8 sm:py-4 text-fluid-body font-medium text-white shadow-[0_12px_40px_-14px_rgba(79,70,229,0.6)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_20px_50px_-16px_rgba(124,58,237,0.7)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    Demander un devis
                    <span
                      aria-hidden
                      className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href="/#services"
                    className="text-fluid-body text-muted underline-offset-8 transition-colors hover:text-ink hover:underline"
                  >
                    Ou revenir vers OPERATOR et ACADEMY
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(presenceServiceJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
    </>
  );
}
