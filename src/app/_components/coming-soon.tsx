import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { EMAIL, INSTAGRAM_URL, type Copy, whatsappHref } from "../_content/site";
import { DoorIntro } from "./door-intro";
import { Snowfall } from "./snowfall";

// Seconds from page load; the doors finish opening and the walk-through ends around 4.6s.
function at(seconds: number): CSSProperties {
  return { "--delay": `${seconds}s` } as CSSProperties;
}

function Dot({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`mx-[0.9em] ${className}`}>
      ·
    </span>
  );
}

const label = "font-mono text-[11px] uppercase tracking-[0.32em]";
const focusRing =
  "focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";

/*
 * Runs before first paint.
 * - The entrance plays once per browser session; reloads go straight in.
 * - Any tap, click or key in the first 3.6s skips to the page (data-skip).
 * - After the entrance has finished, data-entered is set so client-side
 *   navigation (EN/BM switch) does not replay it.
 */
const ENTRANCE_SCRIPT = `(function(){var d=document.documentElement,k="elvara:entered";
try{if(sessionStorage.getItem(k)){d.setAttribute("data-entered","");return}sessionStorage.setItem(k,"1")}catch(e){}
if(matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-entered","");return}
function off(){removeEventListener("pointerdown",skip,true);removeEventListener("keydown",skip,true)}
function skip(){off();d.setAttribute("data-skip","")}
addEventListener("pointerdown",skip,true);addEventListener("keydown",skip,true);
setTimeout(off,3600);setTimeout(function(){d.setAttribute("data-entered","")},7500)})();`;

const LANGS = [
  { href: "/", short: "EN", lang: "en" },
  { href: "/ms", short: "BM", lang: "ms" },
] as const;

type Props = { copy: Copy };

export function ComingSoon({ copy }: Props) {
  const whatsapp = whatsappHref(copy);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ENTRANCE_SCRIPT }} />
      <DoorIntro comingSoon={copy.comingSoon} />

      <main
        lang={copy.htmlLang}
        className="entrance-page forest-glow relative isolate flex min-h-svh flex-col items-center overflow-hidden px-6 pt-6 pb-10 text-center md:px-12 md:pt-8 md:pb-12"
      >
        <Snowfall style={at(3.9)} />

        <header
          className={`${label} reveal flex w-full max-w-6xl items-center justify-between whitespace-nowrap text-light-sage/80`}
          style={at(4.1)}
        >
          <span>Aurexis Solution</span>
          <nav aria-label={copy.switchLabel} className="-mr-2 flex items-center">
            {LANGS.map((l, i) => {
              const current = l.lang === copy.lang;
              return (
                <span key={l.lang} className="flex items-center">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <Link
                    href={l.href}
                    hrefLang={l.lang}
                    lang={l.lang}
                    aria-current={current ? "page" : undefined}
                    className={`px-2 py-3 transition-colors hover:text-ivory ${focusRing} ${current ? "text-champagne" : ""}`}
                  >
                    {l.short}
                  </Link>
                </span>
              );
            })}
          </nav>
        </header>

        <div className="flex w-full flex-1 flex-col items-center justify-center pt-[clamp(56px,13svh,150px)] pb-8 md:pb-6">
          <section className="relative flex flex-col items-center">
            <div className="entrance-arch reveal -z-10" style={at(3.9)} aria-hidden="true" />
            <Image
              src="/brand/elvara-logo-white.svg"
              alt="Elvara by Aurexis Solution"
              width={504}
              height={125}
              priority
              unoptimized
              className="reveal h-auto w-[min(74vw,440px,46svh)]"
              style={at(3.9)}
            />
            <p className={`${label} reveal mt-9 pl-[0.32em] text-champagne md:mt-11`} style={at(4.25)}>
              {copy.comingSoon}
            </p>

            <h1
              className="reveal mt-[clamp(32px,6.5svh,64px)] text-[clamp(32px,8.6vw,52px)] leading-[1.1] text-balance text-ivory"
              style={at(4.5)}
            >
              {copy.headline[0]}{" "}
              <br className={copy.headlineBreak === "always" ? "max-[339px]:hidden" : "max-md:hidden"} />
              {copy.headline[1]}
            </h1>
            <p
              className="reveal mt-5 max-w-[30ch] text-[clamp(16px,4.4vw,19px)] leading-[1.6] text-balance text-light-sage md:max-w-none"
              style={at(4.7)}
            >
              {copy.sub[0]} <br className="max-md:hidden" />
              {copy.sub[1]}
            </p>
          </section>

          <footer className="mt-[clamp(32px,6.5svh,64px)] flex flex-col items-center">
            <hr className="reveal h-px w-[72px] border-0 bg-jade" style={at(4.9)} />
            {/* Two groups so phones break the line cleanly instead of leading with a dot. */}
            <p className={`${label} reveal mt-6 leading-[2] text-light-sage/80`} style={at(5.05)}>
              {copy.sectors.map((line, i) => (
                <span key={line.join()} className="max-md:block">
                  {i > 0 && <Dot className="max-md:hidden" />}
                  {line.map((sector, j) => (
                    <span key={sector}>
                      {j > 0 && <Dot />}
                      {sector}
                    </span>
                  ))}
                </span>
              ))}
            </p>
            <p className={`${label} reveal mt-3 leading-[2] text-champagne`} style={at(5.2)}>
              <span className="max-md:block">www.elvara.my</span>
              <Dot className="max-md:hidden" />
              <a
                href={`mailto:${EMAIL}`}
                className={`-my-3 inline-block py-3 underline-offset-[6px] transition-colors hover:text-ivory hover:underline max-[359px]:my-0 max-[359px]:block max-[359px]:py-0 ${focusRing}`}
              >
                {EMAIL}
              </a>
              <Dot className="max-[359px]:hidden" />
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.instagramLabel}
                className={`-my-3 inline-block py-3 underline-offset-[6px] transition-colors hover:text-ivory hover:underline ${focusRing}`}
              >
                @elvara.my
              </a>
            </p>
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${label} reveal mt-7 rounded-full border border-champagne/45 py-3.5 pr-[1.6em] pl-[calc(1.6em+0.32em)] text-champagne transition-colors hover:border-champagne hover:bg-champagne hover:text-forest ${focusRing}`}
                style={at(5.35)}
              >
                {copy.whatsappLabel}
              </a>
            )}
          </footer>
        </div>
      </main>
    </>
  );
}
