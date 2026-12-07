import { EMAIL, INSTAGRAM_URL, SITE_URL } from "../_content/site";

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Elvara",
      alternateName: "Elvara by Aurexis Solution",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon.png`,
      email: EMAIL,
      sameAs: [INSTAGRAM_URL],
      parentOrganization: { "@type": "Organization", name: "Aurexis Solution" },
      areaServed: { "@type": "Country", name: "Malaysia" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Elvara",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["en-MY", "ms-MY"],
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
