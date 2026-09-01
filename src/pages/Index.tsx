import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import DesignProcess from "@/components/DesignProcess";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Awards from "@/components/Awards";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import About from "@/components/About";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import ScrollProgress from "@/components/ScrollProgress";
import StackingCards from "@/components/StackingCards";

const Index = () => {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <Stats />
      <About />
      <Services />
      <StackingCards />
      <FeaturedWork />
      <DesignProcess />
      <Skills />
      <Testimonials />
      <Awards />
      <Philosophy />
      <CallToAction />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
