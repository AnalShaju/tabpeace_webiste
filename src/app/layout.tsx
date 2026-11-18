import type { Metadata, Viewport } from "next";
import { Courier_Prime, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";
import "./globals.css";

// Only the weights the site actually uses (400 body, 600 links, 700 headings).
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

// next/font's automatic fallback for Courier Prime is metric-adjusted Arial,
// so mono labels showed up in a sans-serif until the webfont arrived (or when
// it was slow or blocked on phones). Fall back to real monospace fonts.
const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Courier New", "ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author, url: site.xUrl }],
  creator: site.author,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: site.xHandle,
  },
  robots: { index: true, follow: true },
  // Optional Google Search Console verification token.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#EADFC8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${courierPrime.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col gap-5 px-4 pb-8 pt-4 sm:gap-7 sm:px-6">
        <a
          href="#main"
          className="sr-only rounded-[10px] border-[3px] border-ink bg-card px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:shadow-hard-4"
        >
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
        {/* Umami analytics: loaded after hydration so it never blocks rendering. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="2023a5de-8ef2-4339-a33a-099dbb7d457f"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
