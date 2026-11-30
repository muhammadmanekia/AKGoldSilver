import Image from "next/image";
import Link from "next/link";
import { GoldBarsIcon } from "./icons";
import { services, servicesSection } from "@/lib/site";

export default function Services() {
  return (
    <section className="bg-surface px-5 pb-[60px] pt-20 md:px-10">
      <p className="text-center text-[16px] font-medium uppercase text-gold-ink">{servicesSection.eyebrow}</p>
      <h2 className="mt-1 text-center font-heading text-[32px] font-medium text-ink">{servicesSection.title}</h2>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <article key={s.slug} className="overflow-hidden rounded-card border border-line bg-card shadow-[0_2px_12px_rgba(0,0,0,.08)]">
            <div className="relative h-[290px]">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute -bottom-4 left-[18px] z-10 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-gold">
                <GoldBarsIcon className="h-4 w-4" />
              </span>
            </div>
            <div className="px-[18px] pb-5 pt-7">
              <p className="text-[12px] font-bold uppercase tracking-[0.96px] text-gold-ink">{servicesSection.cardLabel}</p>
              <h3 className="mt-2 font-heading text-[22px] font-normal text-ink">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[23.25px] text-ink-muted">{s.description}</p>
              <Link href={s.href} className="mt-4 inline-block text-[14px] font-semibold text-gold-ink">
                {servicesSection.cardLink} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
