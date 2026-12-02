import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "OPERATOR — Diagnostic & automatisation pour PME | KONVRT",
  description:
    "OPERATOR, le système KONVRT qui diagnostique ce qui freine votre activité puis automatise vos tâches répétitives — relances, reporting, administratif, onboarding. Trois phases, chacune vendable seule.",
  alternates: { canonical: "/operator" },
  openGraph: {
    title: "OPERATOR — Diagnostic & automatisation pour PME | KONVRT",
    description:
      "Diagnostiquer ce qui freine votre activité, puis automatiser ce qui doit tourner — relances, reporting, administratif, onboarding.",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const constat = [
  "Des heures perdues chaque semaine dans des tâches répétitives à faible valeur : relances, reporting, administratif.",
  "Des process gérés à la main, qui dépendent d'une seule personne et s'oublient dès qu'elle est absente.",
  "Pas les ressources pour recruter un office manager ou un assistant dédié.",
  "Une activité qui ne peut pas grandir sans recruter dans les mêmes proportions.",
];

type Module = { title: string; body: string };

const modules: Module[] = [
  {
    title: "Relances clients automatisées",
    body: "Détection des factures impayées ou devis sans réponse, et envoi de relances personnalisées avec escalade progressive. Vous n'intervenez que si rien ne bouge après plusieurs relances.",
  },
  {
    title: "Reporting automatique",
    body: "Vos indicateurs clés, agrégés depuis vos outils existants et envoyés directement, chaque semaine ou chaque mois. Plus besoin d'aller chercher l'information.",
  },
  {
    title: "Onboarding client automatisé",
    body: "Un parcours d'accueil déclenché dès qu'un client signe : documents, accès, rappels d'étapes. Une expérience homogène, sans oubli.",
  },
  {
    title: "Gestion des demandes entrantes",
    body: "Vos emails et formulaires triés automatiquement selon leur nature, avec réponse contextualisée et tâche créée pour la bonne personne.",
  },
  {
    title: "Suivi administratif et contractuel",
    body: "Des alertes automatiques sur vos échéances critiques — renouvellements, fins de période d'essai, paiements fournisseurs. Rien ne tombe dans les angles morts.",
  },
  {
    title: "Synthèse hebdomadaire",
    body: "Un email, chaque lundi, qui résume l'état de votre activité : ce qui a bien marché, ce qui nécessite une décision, ce qui est en retard.",
  },
];

const methodologie = [
  {
    label: "Audit Commercial & Marketing",
    body: "Positionnement, acquisition, offre — ce qui freine la croissance, avant de construire quoi que ce soit.",
  },
  {
    label: "Audit Technique & Automatisation",
    body: "Vos process et outils cartographiés, les automatisations à plus fort impact identifiées et priorisées.",
  },
  {
    label: "Construction des automatisations",
    body: "Les modules retenus construits sur-mesure, testés, puis mis en production — sans rien à apprendre de votre côté.",
  },
];

type QA = { question: string; answer: string };

const faq: QA[] = [
  {
    question: "OPERATOR remplace-t-il mes outils actuels (CRM, facturation, etc.) ?",
    answer:
      "Non. OPERATOR ne remplace pas vos outils, il se connecte à eux. Vous gardez votre CRM, votre boîte mail, votre logiciel de facturation — OPERATOR crée les ponts et les automatisations entre eux.",
  },
  {
    question: "Dois-je déjà savoir ce qui peut être automatisé ?",
    answer:
      "Non, c'est justement l'objet des deux premiers audits. Si vous savez déjà précisément ce que vous voulez automatiser, vous pouvez aussi démarrer directement par la construction.",
  },
  {
    question: "Combien de temps avant que les automatisations tournent ?",
    answer:
      "Les audits sont livrés en quelques jours ouvrés. La construction des automatisations suit ensuite un rythme sur-mesure, selon le nombre de modules retenus.",
  },
  {
    question: "Dois-je recruter quelqu'un pour gérer OPERATOR une fois en place ?",
    answer:
      "Non. KONVRT assure la maintenance et les ajustements — si un process change de votre côté, les automatisations sont adaptées sans que vous ayez à intervenir.",
  },
  {
    question: "OPERATOR remplace-t-il Site Web ou ACADEMY ?",
    answer:
      "Non, les trois systèmes sont complémentaires et chacun reste vendable seul. OPERATOR diagnostique et automatise vos process ; Site Web vous rend visible et convertit ; ACADEMY forme vos équipes à l'IA.",
  },
  {
    question: "KONVRT intervient-il partout en France ?",
    answer: "Oui, avec une présence particulière dans les Hauts-de-France.",
  },
  {
    question: "Combien coûte OPERATOR ?",
    answer:
      "Il n'y a pas de grille tarifaire standard : le setup dépend des modules retenus, discutés avec vous dès l'audit. Contactez-nous pour en discuter, sans engagement.",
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

function operatorServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "KONVRT — OPERATOR",
    description:
      "Système OPERATOR pour TPE et PME, en trois phases séquentielles — chacune vendable seule : Audit Commercial & Marketing pour identifier ce qui freine la croissance, Audit Technique & Automatisation pour cartographier les process et outils et prioriser les automatisations, Construction des automatisations pour prendre en charge les tâches répétitives.",
    provider: {
      "@type": "Organization",
      name: "KONVRT",
      url: "https://konvrt.fr",
    },
    areaServed: "FR",
  };
}

export default function OperatorPage() {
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
                  Système OPERATOR
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 pb-[0.1em] font-display font-semibold leading-[1.15] tracking-tightest text-ink text-fluid-h1">
                  Libérer votre temps,{" "}
                  <span className="italic text-primary">pour de bon.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mx-auto mt-8 max-w-2xl text-fluid-lead leading-relaxed text-muted">
                  OPERATOR diagnostique ce qui vous fait perdre du temps au
                  quotidien, puis construit les automatisations qui le
                  reprennent en charge — relances, reporting, administratif,
                  onboarding.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5">
                  <a
                    href="/?offre=operator#contact-form"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 sm:px-7 sm:py-3.5 text-fluid-body font-medium text-white shadow-[0_10px_30px_-12px_rgba(79,70,229,0.55)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_16px_40px_-14px_rgba(124,58,237,0.6)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    Demander un audit
                    <span
                      aria-hidden
                      className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href="#modules"
                    className="text-fluid-body text-muted underline-offset-8 transition-colors hover:text-ink hover:underline"
                  >
                    Voir les six modules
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
                  Ce qui freine la plupart{" "}
                  <span className="text-muted">des entreprises.</span>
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
                  Faire disparaître la friction quotidienne — pas la déplacer
                  vers un nouvel outil à apprendre. OPERATOR diagnostique
                  d&rsquo;abord ce qui freine réellement votre activité, puis
                  construit des automatisations sur-mesure qui tournent sans
                  intervention, pour que{" "}
                  <span className="font-display font-medium text-ink">
                    le temps récupéré serve à diriger plutôt qu&rsquo;à
                    exécuter
                  </span>
                  .
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4. Modules */}
        <section
          id="modules"
          aria-label="Modules"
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
                  Modules
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 pb-[0.25em] font-display text-fluid-h2 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Six automatisations,{" "}
                  <span className="text-muted">construites sur-mesure.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-2xl text-fluid-body leading-relaxed text-muted">
                  OPERATOR ne vend pas un logiciel de plus. Chaque module est
                  construit pour vos process réels, et activé selon vos
                  priorités.
                </p>
              </Reveal>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-6">
              {modules.map((m, i) => (
                <Reveal key={m.title} as="li" delay={0.08 + i * 0.06}>
                  <article className="group relative flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white/70 p-6 backdrop-blur-sm transition-transform duration-500 ease-out-expo hover:-translate-y-1 sm:p-8">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-white font-display text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 pb-[0.25em] font-display text-fluid-h3 font-semibold leading-[1.5] tracking-tight text-ink">
                      {m.title}
                    </h3>
                    <p className="mt-3 text-fluid-body leading-relaxed text-muted">
                      {m.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Méthodologie */}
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
                    Trois phases,
                    <br />
                    chacune vendable seule.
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

        {/* 6. Ce qui change */}
        <section className="relative py-16 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 max-w-content bg-gradient-to-r from-transparent via-ink/10 to-transparent"
          />
          <div className="mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <span className="text-fluid-eyebrow font-medium uppercase tracking-[0.22em] text-primary">
                  Ce qui change
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-6 text-fluid-body leading-relaxed text-muted">
                  Les premières semaines, vous arrêtez de faire ce que vous
                  redoutiez de faire. Puis vous récupérez du temps sur votre
                  semaine. Et au bout de quelques mois, vous ne concevez plus
                  de travailler sans.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section
          aria-label="Questions fréquentes — OPERATOR"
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
                  <span className="text-muted">demande sur OPERATOR.</span>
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

        {/* 8. CTA final */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-hero-glow opacity-90"
          />
          <div className="relative mx-auto w-full max-w-content px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <h2 className="pb-[0.25em] font-display text-fluid-h1 font-semibold leading-[1.5] tracking-tightest text-ink">
                  Prêt à passer{" "}
                  <span className="italic text-primary">à l&rsquo;action ?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mx-auto mt-6 max-w-2xl text-fluid-lead leading-relaxed text-muted">
                  Un premier échange, sans engagement, pour regarder où vous
                  en êtes et ce qui peut être automatisé en premier.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-10 flex flex-col items-center gap-5">
                  <a
                    href="/?offre=operator#contact-form"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 sm:px-8 sm:py-4 text-fluid-body font-medium text-white shadow-[0_12px_40px_-14px_rgba(79,70,229,0.6)] transition-all duration-300 ease-out-expo hover:bg-primary-hover hover:shadow-[0_20px_50px_-16px_rgba(124,58,237,0.7)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    Demander un audit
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
                    Ou revenir vers Site Web et ACADEMY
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(operatorServiceJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
    </>
  );
}
