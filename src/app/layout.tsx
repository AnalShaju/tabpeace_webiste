import type { Metadata } from "next";
import { Courier_Prime, Instrument_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = "TabPeace – Make peace with your tabs";
const description =
  "Tell TabPeace what you're working on. It sorts your open tabs into Chrome's own tab groups, and changes nothing until you approve.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "TabPeace",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${courierPrime.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col gap-5 px-4 pb-8 pt-4 sm:gap-7 sm:px-6">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
