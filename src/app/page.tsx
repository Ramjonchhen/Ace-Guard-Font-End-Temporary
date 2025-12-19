import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Roadmap } from "@/components/sections/Roadmap";
import { Vision } from "@/components/sections/Vision";


export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Vision />
        <Roadmap />
      </main>
      <Footer />
    </>
  );
}