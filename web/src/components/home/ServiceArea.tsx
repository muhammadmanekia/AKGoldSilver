import Link from "next/link";
import { cities, serviceArea } from "@/lib/site";
import { CalendarIcon, CheckCircleIcon, PinIcon, TruckIcon } from "./icons";
import ServiceAreaMap from "./ServiceAreaMap";

const featureIcons = [PinIcon, CalendarIcon];

export default function ServiceArea() {
  return (
    <section id="locations" className="bg-surface px-5 pb-[100px] pt-[60px] md:px-10">
      <div className="grid gap-8 rounded-card bg-card p-6 lg:grid-cols-[1fr_auto_0.85fr] lg:gap-0 lg:p-6">
        <div className="lg:border-r lg:border-line lg:pr-6">
          <p className="text-[16px] font-medium uppercase text-gold-ink">{serviceArea.eyebrow}</p>
          <h2 className="mt-3 font-heading text-[30px] font-medium leading-[1.2] text-ink">{serviceArea.title}</h2>
          <div className="my-4 h-0.5 w-10 bg-gold" />
          <p className="text-[15px] leading-6 text-ink-muted">{serviceArea.paragraph}</p>
          <div className="mt-5 flex flex-col gap-4">
            {serviceArea.features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <div key={f.title} className="flex items-start gap-3">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-white text-black">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[16px] font-bold text-ink">{f.title}</p>
                    <p className="text-[14px] leading-5 text-ink-muted">{f.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col lg:border-r lg:border-line lg:px-6">
          <h3 className="font-heading text-[24px] font-medium text-ink">{serviceArea.areasTitle}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
            {cities.map((c) => (
              <li key={c.name}>
                <Link href={encodeURI(c.href)} className="flex items-center gap-2 text-[15px] font-medium text-ink-muted">
                  <CheckCircleIcon className="h-4 w-4 shrink-0 text-gold-ink" />
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-5 lg:mt-8">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink text-ink">
              <TruckIcon className="h-5 w-5" />
            </span>
            <div className="min-w-[180px] flex-1">
              <p className="text-[14px] font-bold text-ink">{serviceArea.notFoundTitle}</p>
              <p className="text-[13px] text-ink-muted">{serviceArea.notFoundText}</p>
            </div>
            <Link
              href={serviceArea.cta.href}
              className="flex h-[45px] items-center justify-center rounded-card bg-gold px-6 text-[16px] font-medium text-dark-text"
            >
              {serviceArea.cta.label}
            </Link>
          </div>
        </div>
        <div className="h-[320px] overflow-hidden rounded-card bg-map-panel lg:ml-6 lg:h-auto lg:min-h-[477px]">
          <ServiceAreaMap />
        </div>
      </div>
    </section>
  );
}
