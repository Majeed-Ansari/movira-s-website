import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import ServicesSection from "@/components/services/ServicesSection";
import DestinationsSection from "@/components/destination/DestinationsSection";
import WhyChoose from "@/components/whychoose/WhyChoose";
import TrustPilotBar from "@/components/movira/TrustPilotBar";
import TrustSection from "@/components/movira/TrustSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import AIEligibility from "@/components/ai/AIEligibility";
import ConsultationForm from "@/components/forms/ConsultationForm";
import Footer from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      <Navbar />

      <Hero />
      <TrustPilotBar />
      <TrustSection />

      <ServicesSection />

      <DestinationsSection />

      <WhyChoose />

      <AIEligibility />

      <ConsultationForm />
      <WhatsAppButton />

      <Footer />

    </main>
  );
}