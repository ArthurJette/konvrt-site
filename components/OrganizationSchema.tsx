import { EMAIL, LINKEDIN_URL, SITE_URL } from "@/lib/site";

const DESCRIPTION =
  "Pour les TPE et PME, KONVRT installe trois systèmes complémentaires — OPERATOR pour diagnostiquer et automatiser, Site Web (Présence) pour être visible et convertir, ACADEMY pour former les équipes à l'IA — afin que votre performance ne dépende plus de vous.";

export default function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KONVRT",
    url: SITE_URL,
    description: DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/brand/logo-mark.png`,
      width: 512,
      height: 512,
    },
    sameAs: [LINKEDIN_URL],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: EMAIL,
        contactType: "customer service",
        areaServed: "FR",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
