import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/site";
import { profile } from "@/data/profile";

// Self-hosted so builds never depend on reaching Google Fonts. Both fonts are SIL OFL 1.1.
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-normal.woff2", style: "normal", weight: "200 800" },
    { path: "./fonts/newsreader-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

const hanken = localFont({
  src: [{ path: "./fonts/hanken-grotesk-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-hanken",
  display: "swap",
});

const description =
  "Computer Science student at BINUS University and IT developer intern at Hibank Indonesia, building banking integrations, internal tools and applied AI.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Fernando Darren Rachman",
    default: "Fernando Darren Rachman, software and AI engineer",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fernando Darren Rachman",
    description,
    type: "website",
    siteName: "Fernando Darren Rachman",
    url: SITE_URL,
  },
  twitter: {
    card: "summary",
    title: "Fernando Darren Rachman",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#141619" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    jobTitle: "IT Developer Intern",
    worksFor: { "@type": "Organization", name: "PT Bank Hibank Indonesia" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "BINUS University" },
    ...(profile.email ? { email: profile.email } : {}),
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${hanken.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-paper focus:px-3 focus:py-2 focus:text-meta"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
