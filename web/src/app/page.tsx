import FaqContact from "@/components/home/FaqContact";
import Hero from "@/components/home/Hero";
import Reviews from "@/components/home/Reviews";
import ServiceArea from "@/components/home/ServiceArea";
import Services from "@/components/home/Services";
import Stats from "@/components/home/Stats";
import WhyChoose from "@/components/home/WhyChoose";

export default function Home() {
  return (
    <main>
      <Hero />
      <Reviews />
      <Services />
      <Stats />
      <ServiceArea />
      <WhyChoose />
      <FaqContact />
    </main>
  );
}
