import Hero from "@/components/sections/Hero";
import StackBand from "@/components/sections/StackBand";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Craft from "@/components/sections/Craft";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <StackBand />
      <Work />
      <About />
      <Craft />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}
