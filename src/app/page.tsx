import type { Metadata } from "next";
import { ComingSoon } from "./_components/coming-soon";
import { JsonLd } from "./_components/json-ld";
import { EN } from "./_content/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { "en-MY": "/", "ms-MY": "/ms", "x-default": "/" },
  },
};

export default function Home() {
  return (
    <>
      <JsonLd />
      <ComingSoon copy={EN} />
    </>
  );
}
