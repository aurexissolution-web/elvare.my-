import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Snowfall } from "./_components/snowfall";

export const metadata: Metadata = {
  title: "Page not found · Elvara",
};

const label = "font-mono text-[11px] uppercase tracking-[0.32em]";

export default function NotFound() {
  return (
    <main className="entrance-page forest-glow relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <Snowfall />

      <section className="relative flex flex-col items-center">
        <div className="entrance-arch -z-10" aria-hidden="true" />
        <Link href="/" aria-label="Elvara home" className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne">
          <Image
            src="/brand/elvara-logo-white.svg"
            alt="Elvara by Aurexis Solution"
            width={504}
            height={125}
            unoptimized
            className="h-auto w-[min(60vw,280px)]"
          />
        </Link>

        <p className={`${label} mt-12 pl-[0.32em] text-champagne`}>404</p>
        <h1 className="mt-6 max-w-[15ch] text-[clamp(28px,7.4vw,44px)] leading-[1.15] text-balance text-ivory">
          This door doesn&rsquo;t lead anywhere.
        </h1>
        <p className="mt-4 max-w-[34ch] text-[clamp(16px,4.2vw,18px)] leading-[1.6] text-balance text-light-sage">
          The page you&rsquo;re looking for isn&rsquo;t here. Elvara is coming soon.
        </p>

        <Link
          href="/"
          className={`${label} mt-10 rounded-full border border-champagne/45 py-3.5 pr-[1.6em] pl-[calc(1.6em+0.32em)] text-champagne transition-colors hover:border-champagne hover:bg-champagne hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne`}
        >
          Back to Elvara
        </Link>
      </section>
    </main>
  );
}
