import Image from "next/image";
import { whyChoose } from "@/lib/site";
import { CheckIcon } from "./icons";

export default function WhyChoose() {
  return (
    <section className="grid bg-surface lg:grid-cols-2">
      <div className="relative min-h-[320px] lg:min-h-[589px]">
        <Image src={whyChoose.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="p-5 md:p-10">
        <p className="text-[16px] font-medium uppercase text-gold-ink">{whyChoose.eyebrow}</p>
        <h2 className="mt-3 font-heading text-[30px] font-medium text-ink">
          {whyChoose.titlePrefix}
          {whyChoose.titleBrand}
          {whyChoose.titleSuffix}
        </h2>
        <p className="mt-4 text-[16px] leading-6 text-ink-muted">{whyChoose.paragraph}</p>
        <ul className="mt-5 flex flex-col gap-3">
          {whyChoose.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[16px] leading-[25.6px] text-ink-muted">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-dark-text">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
