import type { Metadata } from "next";
import { ComingSoon } from "../_components/coming-soon";
import { JsonLd } from "../_components/json-ld";
import { MS } from "../_content/site";

const shareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Elvara by Aurexis Solution. A calmer way to run your centre. Coming soon.",
};

const description =
  "Tempahan, kaunter hadapan, pakej dan laman web anda dalam satu sistem untuk spa, pusat kesejahteraan, pemulihan, kecantikan dan klinik estetik. Buatan Malaysia. Akan datang.";

export const metadata: Metadata = {
  title: "Elvara · Sistem tempahan dan kaunter hadapan untuk pusat anda",
  description,
  alternates: {
    canonical: "/ms",
    languages: { "en-MY": "/", "ms-MY": "/ms", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: "/ms",
    siteName: "Elvara by Aurexis Solution",
    title: "Elvara · Cara lebih tenang untuk mengurus pusat anda",
    description,
    locale: "ms_MY",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elvara · Cara lebih tenang untuk mengurus pusat anda",
    description,
    images: [shareImage],
  },
};

export default function HomeMs() {
  return (
    <>
      <JsonLd />
      <ComingSoon copy={MS} />
    </>
  );
}
