import Container from "@/components/Container";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import { site } from "@/lib/site";

// TODO: add SoftwareApplication structured data after the Chrome Web Store
// listing is live. The extension isn't published yet, and premature or false
// structured data (offers, ratings, FAQPage) can get the site penalized.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  author: {
    "@type": "Person",
    name: site.author,
    url: site.xUrl,
    sameAs: [site.xUrl],
  },
};

export default function Home() {
  return (
    <Container
      as="main"
      id="main"
      className="flex flex-1 flex-col gap-5 sm:gap-7"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escape "<" so the JSON can never close the script tag.
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Features />
      <Faq />
    </Container>
  );
}
