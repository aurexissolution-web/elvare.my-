export const SITE_URL = "https://www.elvara.my";
export const INSTAGRAM_URL = "https://www.instagram.com/elvara.my/";
export const EMAIL = "info@elvara.my";

// Aurexis Solution's WhatsApp (+60 16-407 1129). Digits only with country code; empty hides the button.
export const WHATSAPP_NUMBER = "60164071129";

export type Lang = "en" | "ms";

export type Copy = {
  lang: Lang;
  htmlLang: string;
  path: string;
  comingSoon: string;
  headline: [string, string];
  // "always": keep the two-line split on phones too; "desktop": let phones wrap naturally.
  headlineBreak: "always" | "desktop";
  sub: [string, string];
  sectors: string[][];
  whatsappLabel: string;
  whatsappMessage: string;
  instagramLabel: string;
  switchLabel: string;
};

export const EN: Copy = {
  lang: "en",
  htmlLang: "en-MY",
  path: "/",
  comingSoon: "Coming soon",
  headline: ["A calmer way", "to run your centre."],
  headlineBreak: "always",
  sub: ["Booking, front desk, packages and your website.", "One system, made in Malaysia."],
  sectors: [
    ["Spa", "Wellness", "Rehab"],
    ["Beauty", "Aesthetics"],
  ],
  whatsappLabel: "Chat on WhatsApp",
  whatsappMessage: "Hi Elvara, I'd like to know more about Elvara for my centre.",
  instagramLabel: "Elvara on Instagram (@elvara.my)",
  switchLabel: "Language",
};

// Draft Bahasa Malaysia copy: needs a review by a native speaker before launch.
export const MS: Copy = {
  lang: "ms",
  htmlLang: "ms-MY",
  path: "/ms",
  comingSoon: "Akan datang",
  headline: ["Cara lebih tenang untuk", "mengurus pusat anda."],
  headlineBreak: "desktop",
  sub: ["Tempahan, kaunter hadapan, pakej dan laman web anda.", "Satu sistem, buatan Malaysia."],
  sectors: [
    ["Spa", "Kesejahteraan"],
    ["Pemulihan", "Kecantikan", "Estetik"],
  ],
  whatsappLabel: "WhatsApp kami",
  whatsappMessage: "Hai Elvara, saya ingin tahu lebih lanjut tentang Elvara untuk pusat saya.",
  instagramLabel: "Elvara di Instagram (@elvara.my)",
  switchLabel: "Bahasa",
};

export function whatsappHref(copy: Copy): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(copy.whatsappMessage)}`;
}
