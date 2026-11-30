import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FaqContact from "@/components/home/FaqContact";
import Hero from "@/components/home/Hero";
import Reviews from "@/components/home/Reviews";
import ServiceArea from "@/components/home/ServiceArea";
import Services from "@/components/home/Services";
import Stats from "@/components/home/Stats";
import WhyChoose from "@/components/home/WhyChoose";
import { citySlugs, findCity } from "@/lib/content/cities";

export function generateStaticParams() {
  return citySlugs.map((city) => ({ city }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const city = findCity(decodeURIComponent((await params).city));
  if (!city) return {};
  return {
    title: `${city.name} | AK Gold & Silver`,
    description: `Top gold & jewelry exchange services in ${city.name}, TX. AK Gold & Silver provides transparent valuations and top market payouts in ${city.name} and the surrounding area.`,
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const city = findCity(decodeURIComponent((await params).city));
  if (!city) notFound();
  return (
    <main>
      <Hero city={city.name} />
      <Reviews />
      <Services />
      <Stats />
      <ServiceArea />
      <WhyChoose />
      <FaqContact />
    </main>
  );
}
