import Container from "@/components/Container";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <Container as="main" className="flex flex-1 flex-col gap-5 sm:gap-7">
      <Hero />
      <Features />
      <Faq />
    </Container>
  );
}
