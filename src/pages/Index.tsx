import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Contact } from "@/components/Contact";
import { Built } from "@/components/Built";

const Index = () => {
  return (
    <main className="min-h-screen bg-cream">
      <Hero />
      <Services />
      <Built />
      <Stats />
      <Contact />
    </main>
  );
};

export default Index;