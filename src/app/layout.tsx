import type { Metadata, Viewport } from "next";
import { Geist_Mono, Tenor_Sans } from "next/font/google";
import "./globals.css";

const tenor = Tenor_Sans({
  variable: "--font-tenor",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  weight: "500",
  subsets: ["latin"],
});

const description =
  "Booking, front desk, packages and your website in one system for spas, wellness, rehab, beauty and aesthetic clinics. Made in Malaysia. Coming soon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.elvara.my"),
  title: "Elvara · Booking and front desk system for centres in Malaysia",
  description,
  applicationName: "Elvara",
  authors: [{ name: "Aurexis Solution" }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Elvara by Aurexis Solution",
    title: "Elvara · A calmer way to run your centre",
    description,
    locale: "en_MY",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elvara · A calmer way to run your centre",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2019",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-MY" suppressHydrationWarning className={`${tenor.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
