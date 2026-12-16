import { SITE_URL } from "@/lib/articles.shared";
import type { ServicePageContent } from "@/data/services";

export function serviceHead(service: ServicePageContent) {
  const url = `${SITE_URL}/${service.slug}`;
  const title = `${service.label} — Williams Olayemi Martins`;

  return {
    meta: [
      { title },
      { name: "description", content: service.description },
      { property: "og:title", content: title },
      { property: "og:description", content: service.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: service.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.label,
          description: service.description,
          provider: {
            "@type": "Person",
            name: "Williams Olayemi Martins",
            url: SITE_URL,
          },
          areaServed: ["Lagos, Nigeria", "Worldwide"],
          url,
        }),
      },
    ],
  };
}
