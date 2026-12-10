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
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.jpg", type: "image/jpeg" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.jpg",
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
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "ExpatDE Career — German Lebenslauf & Anschreiben Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ExpatDE Career — German Lebenslauf, Anschreiben & ATS Builder",
    description:
      "Build ATS-ready German Lebenslauf CVs, DIN 5008 Anschreiben cover letters, and prepare for Germany tech interviews.",
    images: ["/og-default.jpg"],
    creator: "@expatde",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('expatde-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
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
