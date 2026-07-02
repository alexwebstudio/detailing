import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import BeforeAfter from "@/components/BeforeAfter";
import Cases from "@/components/Cases";
import Stats from "@/components/Stats";
import Showreel from "@/components/Showreel";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <BeforeAfter />
      <Cases />
      <Stats />
      <Showreel />
      <Team />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
