import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/sonner";
import { SentryProvider } from "@/components/providers/sentry-provider";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://app.expatde.com"),
  title: "ExpatDE Career — German Lebenslauf, Anschreiben & ATS Builder",
  description:
    "Build ATS-ready German Lebenslauf CVs, DIN 5008 Anschreiben cover letters, track job applications, and prepare for Germany tech interviews with ExpatDE Career.",
  keywords: [
    "German Lebenslauf builder",
    "DIN 5008 Anschreiben",
    "Germany tech jobs CV",
    "EU Blue Card resume",
    "Chancenkarte CV builder",
    "ATS resume Germany",
    "ExpatDE Career",
  ],
  authors: [{ name: "ExpatDE" }],
  creator: "ExpatDE",
  publisher: "ExpatDE",
  robots: "index, follow",
  icons: {
    icon: [
      {
        url: "/images/favicon/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/images/favicon/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/favicon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/images/favicon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      { url: "/images/favicon/favicon.ico", sizes: "any" },
    ],
    apple: [
      {
        url: "/images/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://app.expatde.com",
    siteName: "ExpatDE Career",
    title: "ExpatDE Career — German Lebenslauf, Anschreiben & ATS Builder",
    description:
      "Build ATS-ready German Lebenslauf CVs, DIN 5008 Anschreiben cover letters, and prepare for Germany tech interviews.",
    images: [
      {
        url: "/images/landing-page/hero_1.svg",
        width: 852,
        height: 608,
        alt: "ExpatDE Career — German Lebenslauf & Anschreiben Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ExpatDE Career — German Lebenslauf, Anschreiben & ATS Builder",
    description:
      "Build ATS-ready German Lebenslauf CVs, DIN 5008 Anschreiben cover letters, and prepare for Germany tech interviews.",
    images: ["/images/landing-page/hero_1.svg"],
    creator: "@expatde",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${fraunces.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <SentryProvider />
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
