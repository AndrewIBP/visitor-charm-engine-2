import { Hero } from "@/components/Hero";
import { TrustBanner } from "@/components/TrustBanner";
import { Packages } from "@/components/Packages";
import { Benefits } from "@/components/Benefits";
import { Process } from "@/components/Process";
import { Documentation } from "@/components/Documentation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBanner />
      <Packages />
      <Benefits />
      <Process />
      <Documentation />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
