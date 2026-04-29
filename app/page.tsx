import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import WhyBridgeway from "@/components/WhyBridgeway";
import Courses from "@/components/Courses";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsBar />
      <WhyBridgeway />
      <Courses />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
