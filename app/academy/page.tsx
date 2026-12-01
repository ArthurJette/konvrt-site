import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "ACADEMY — Formation IA en entreprise | KONVRT",
  description:
    "ACADEMY, le système KONVRT de formation et de coaching à l'intelligence artificielle pour les dirigeants et les équipes de TPE, PME et PMI : diagnostic de maturité IA, sensibilisation des dirigeants, formation par métier, coaching continu.",
  alternates: { canonical: "/academy" },
  openGraph: {
    title: "ACADEMY — Formation IA en entreprise | KONVRT",
    description:
      "Rendre votre entreprise autonome dans son usage quotidien de l'intelligence artificielle — diagnostic, sensibilisation des dirigeants, formation par métier, coaching continu.",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const problematiques = [
  "Des compétences IA inégales d'une équipe à l'autre, sans vision d'ensemble.",
  "Des usages déjà présents, mais dispersés et non accompagnés.",
  "Des freins à l'adoption qui restent non identifiés, donc non traités.",
  "Aucune stratégie claire pour faire de l'IA une compétence durable.",
];

type Prestation = { title: string; items: string[] };

const prestations: Prestation[] = [
  {
    title: "Diagnostic de maturité IA",
    items: [
      "Évaluation des compétences internes",
      "Analyse des usages existants",
      "Identification des besoins de formation",
      "Identification des freins à l'adoption",
      "Construction d'un parcours personnalisé",
    ],
  },
  {
    title: "Sensibilisation des dirigeants",
    items: [
      "Compréhension des enjeux de l'intelligence artificielle",
      "Identification des opportunités stratégiques",
      "Compréhension des limites et des risques",
      "Identification des gains de productivité potentiels",
      "Construction d'une stratégie d'adoption",
    ],
  },
  {
    title: "Formation IA des collaborateurs",
    items: [
      "Fonctionnement des modèles de langage",
      "Maîtrise des principaux outils IA",
      "Prompt engineering",
      "Analyse de documents et de données, rédaction et synthèse",
      "Vérification des réponses et gestion des hallucinations",
      "Confidentialité, sécurité et bonnes pratiques",
    ],
  },
  {
    title: "Formation spécialisée par métier",
    items: [
      "Programmes adaptés aux besoins de chaque service",
      "Exercices pratiques et situations professionnelles concrètes",
    ],
  },
  {
    title: "Coaching et accompagnement continu",
    items: [
      "Assistance aux collaborateurs dans la durée",
      "Identification de nouveaux usages, optimisation des pratiques",
      "Suivi de l'adoption et mesure des gains de productivité",
      "Accompagnement de la direction",
    ],
  },
];

const metiers = [
  "Direction générale",
  "Commerce",
  "Marketing",
  "Ressources humaines",
  "Administration",
  "Industrie",
  "Service client",
];

const methodologie = [
  {
    label: "Diagnostiquer",
    body: "Évaluer les compétences et les usages existants, identifier les freins, construire un parcours adapté.",
  },
  {
    label: "Sensibiliser",
    body: "Donner à la direction une lecture claire des enjeux, des opportunités et des limites de l'IA.",
  },
  {
    label: "Former",
    body: "Monter les équipes en compétence, métier par métier, sur des cas concrets plutôt que des généralités.",
  },
  {
    label: "Accompagner",
    body: "Suivre l'adoption dans la durée, ajuster les pratiques, mesurer les gains réels.",
  },
];

type QA = { question: string; answer: string };

const faq: QA[] = [
  {
    question: "Qui anime les formations ACADEMY ?",
    answer:
      "Arthur Jette, fondateur de KONVRT, anime personnellement les formations et le coaching.",
  },
  {
    question: "Faut-il déjà utiliser l'IA pour suivre ACADEMY ?",
    answer:
      "Non. Le diagnostic de maturité IA évalue vos compétences et vos usages existants — qu'ils soient inexistants ou déjà présents mais dispersés — et construit un parcours personnalisé à partir de ce point de départ.",
  },
  {
    question:
      "Les formations s'adressent-elles aux dirigeants ou aux équipes ?",
    answer:
      "Les deux. ACADEMY commence par une sensibilisation des dirigeants aux enjeux et à la stratégie, puis forme les collaborateurs par métier sur des cas concrets, et accompagne l'adoption dans la durée.",
  },
  {
    question: "Les formations ont-elles lieu en présentiel ou à distance ?",
    answer:
      "Les deux sont possibles. Le format — présentiel ou distanciel, durée, rythme — se décide avec vous à partir du diagnostic de maturité IA, sans parcours standard imposé.",
  },
  {
    question: "Mes données et celles de mon entreprise sont-elles protégées ?",
    answer:
      "Oui, la confidentialité et la sécurité des données font partie intégrante du programme : elles sont travaillées avec vos collaborateurs au même titre que le prompt engineering ou la vérification des réponses, pour des usages de l'IA responsables au quotidien.",
  },
  {
    question: "ACADEMY remplace-t-il OPERATOR ou Site Web ?",
    answer:
      "Non, les trois systèmes sont complémentaires et chacun reste vendable seul. ACADEMY forme vos équipes à l'IA ; OPERATOR diagnostique et automatise vos process ; Site Web vous rend visible et convertit. La formation IA peut d'ailleurs révéler des besoins d'automatisation traités ensuite par OPERATOR.",
  },
  {
    question: "KONVRT intervient-il partout en France ?",
    answer:
      "Oui, avec une présence particulière dans les Hauts-de-France.",
  },
  {
    question: "Combien coûte une formation ACADEMY ?",
    answer:
      "Il n'y a pas de grille tarifaire standard : le parcours est construit avec vous à partir du diagnostic de maturité IA, et le tarif en découle. Contactez-nous pour en discuter, sans engagement.",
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

function academyServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "KONVRT — ACADEMY",
    description:
      "Formation, sensibilisation et coaching à l'intelligence artificielle pour les dirigeants et les équipes de TPE/PME/PMI : diagnostic de maturité IA, sensibilisation des dirigeants, formation des collaborateurs par métier, coaching et accompagnement continu.",
    provider: {
      "@type": "Organization",
      name: "KONVRT",
      url: "https://konvrt.fr",
    },
    areaServed: "FR",
  };
}

export default function AcademyPage() {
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
                  Système ACADEMY
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 pb-[0.1em] font-display font-semibold leading-[1.15] tracking-tightest text-ink text-fluid-h1">
                  Former vos équipes{" "}
                  <span className="italic text-primary">à l&rsquo;IA.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mx-auto mt-8 max-w-2xl text-fluid-lead leading-relaxed text-muted">
                  Rendre votre entreprise autonome dans son usage quotidien de
                  l&rsquo;intelligence artificielle — pour vos dirigeants, et
                  pour chacun de vos métiers.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5">
                  <a
                    href="/?offre=academy#contact-form"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 sm:px-7 sm:py-3.5 text-fluid-body font-medium text-white shadow-[0_10px_30px_-12px_rgba(79,70,229,0.55)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_16px_40px_-14px_rgba(124,58,237,0.6)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    Former mes collaborateurs
                    <span
                      aria-hidden
                      className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href="#programmes"
                    className="text-fluid-body text-muted underline-offset-8 transition-colors hover:text-ink hover:underline"
                  >
                    Voir les cinq prestations
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 2. Problématiques */}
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
                  Ce qui freine la plupart{" "}
                  <span className="text-muted">des entreprises.</span>
                </h2>
              </Reveal>
              <ul className="mt-10 space-y-4">
                {problematiques.map((line, i) => (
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

        {/* 3. Bénéfices */}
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
                  Faire de l&rsquo;intelligence artificielle une{" "}
                  <span className="font-display font-medium text-ink">
                    compétence opérationnelle durable
                  </span>{" "}
                  au sein de votre entreprise — pas un effet de mode qui
                  retombe après une démonstration.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Programmes — les cinq prestations */}
        <section
          id="programmes"
          aria-label="Programmes"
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
                  Programmes
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Cinq prestations,{" "}
                  <span className="text-muted">un seul parcours.</span>
                </h2>
              </Reveal>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-2 md:gap-6">
              {prestations.map((p, i) => (
                <Reveal key={p.title} as="li" delay={0.08 + i * 0.06}>
                  <article className="group relative flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white/70 p-6 backdrop-blur-sm transition-transform duration-500 ease-out-expo hover:-translate-y-1 sm:p-8">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-white font-display text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 pb-[0.25em] font-display text-fluid-h3 font-semibold leading-[1.5] tracking-tight text-ink">
                      {p.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {p.items.map((it) => (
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

        {/* 5. Cas d'usage par métier */}
        <section className="relative py-16 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 max-w-content bg-gradient-to-r from-transparent via-ink/10 to-transparent"
          />
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Par métier
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Des programmes adaptés{" "}
                  <span className="text-muted">à chaque service.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-2xl text-fluid-body leading-relaxed text-muted">
                  Toujours sur des exercices pratiques et des situations
                  professionnelles concrètes — jamais une formation
                  générique plaquée sur tous les services.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <ul className="mt-8 flex flex-wrap gap-3">
                {metiers.map((m) => (
                  <li
                    key={m}
                    className="rounded-full border border-ink/[0.08] bg-white/70 px-4 py-2 text-fluid-body text-muted backdrop-blur-sm"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 6. Méthodologie */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Reveal>
                  <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                    Méthodologie
                  </span>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                    Quatre étapes,
                    <br />
                    pas une recette.
                  </h2>
                </Reveal>
              </div>
              <ul className="lg:col-span-7">
                {methodologie.map((step, i) => (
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

        {/* 7. Formats d'intervention */}
        <section className="relative py-16 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 max-w-content bg-gradient-to-r from-transparent via-ink/10 to-transparent"
          />
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Formats
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-6 text-fluid-body leading-relaxed text-muted">
                  Le format &mdash; durée, rythme, présentiel ou distanciel
                  &mdash; se décide avec vous, à partir du diagnostic de
                  maturité IA. Pas de parcours standard imposé : chaque
                  intervention est calée sur votre contexte et vos équipes.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section
          aria-label="Questions fréquentes — ACADEMY"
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
                  <span className="text-muted">demande sur ACADEMY.</span>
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

        {/* 9. CTA final */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-hero-glow opacity-90"
          />
          <div className="relative mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <h2 className="pb-[0.25em] font-display text-fluid-h1 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Prêt à former{" "}
                  <span className="italic text-primary">vos équipes ?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mx-auto mt-6 max-w-2xl text-fluid-lead leading-relaxed text-muted">
                  Un premier échange, sans engagement, pour regarder où vous
                  en êtes et ce qui ferait avancer vos équipes.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-10 flex flex-col items-center gap-5">
                  <a
                    href="/?offre=academy#contact-form"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 sm:px-8 sm:py-4 text-fluid-body font-medium text-white shadow-[0_12px_40px_-14px_rgba(79,70,229,0.6)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_20px_50px_-16px_rgba(124,58,237,0.7)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    Former mes collaborateurs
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
                    Ou revenir vers OPERATOR et PRÉSENCE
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(academyServiceJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
    </>
  );
}
