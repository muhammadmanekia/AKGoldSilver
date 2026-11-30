import Image from "next/image";
import Link from "next/link";
import FaqContact from "@/components/home/FaqContact";
import { CheckIcon, DiamondIcon, HandshakeIcon, ThumbsUpIcon } from "@/components/home/icons";
import { serviceImages, type ServiceEntry, type ServicePageContent } from "@/lib/content/services";
import ServiceHero from "./ServiceHero";

const featureIcons = [DiamondIcon, HandshakeIcon, ThumbsUpIcon];

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-[16px] font-medium uppercase text-gold-ink">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-[30px] font-medium leading-[1.2] text-ink">{title}</h2>
      <div className="mt-4 h-0.5 w-10 bg-gold" />
    </div>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="mt-6 space-y-4 text-[16px] leading-[26px] text-ink-muted">
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Features({ items }: { items: ServiceEntry[] }) {
  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-0">
      {items.map((e, i) => {
        const Icon = featureIcons[i % featureIcons.length];
        return (
          <li key={e.title} className="sm:border-l sm:border-line sm:px-5 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0">
            <Icon className="h-8 w-8 text-gold-ink" />
            <h3 className="mt-3 text-[16px] font-bold text-ink">{e.title}</h3>
            <p className="mt-1 text-[14px] leading-[22px] text-ink-muted">{e.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

function Checklist({ items }: { items: ServiceEntry[] }) {
  return (
    <ul className="mt-8 space-y-4">
      {items.map((e) => (
        <li key={e.title} className="flex items-start gap-3 text-[16px] leading-[26px]">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-dark-text"><CheckIcon className="h-4 w-4" /></span>
          <span className="text-ink-muted">
            <strong className="font-bold text-ink">{e.title}</strong> — {e.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Photo({ src }: { src: string }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card">
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

const section = "bg-surface px-5 py-[60px] md:px-10";
const inner = "grid items-center gap-10 lg:grid-cols-2 lg:gap-16";

export default function ServicePage({ page }: { page: ServicePageContent }) {
  const img = serviceImages[page.slug];
  return (
    <main>
      <ServiceHero page={page} />
      <section className={section}>
        <div className={inner}>
          <div>
            <Heading eyebrow="Overview" title={page.overview.h2} />
            <Paragraphs items={page.overview.paragraphs} />
            <Features items={page.overview.cards} />
          </div>
          {img && <Photo src={img.overview} />}
        </div>
      </section>
      <section className={section}>
        <div className={`${inner} lg:items-start`}>
          <div>
            <Heading eyebrow="Why It Matters" title={page.why.h2} />
            <Paragraphs items={page.why.paragraphs} />
          </div>
          <Checklist items={page.why.bullets} />
        </div>
      </section>
      <section className={section}>
        <div className={inner}>
          <div>
            <Heading eyebrow="What's Included" title={page.included.h2} />
            <Paragraphs items={page.included.paragraphs} />
            <Checklist items={page.included.items} />
            <Link
              href="/contact"
              className="mt-8 flex h-[45px] w-full items-center justify-center rounded-card bg-gold text-[16px] font-medium text-dark-text md:w-[310px]"
            >
              Contact Us
            </Link>
          </div>
          {img && <Photo src={img.included} />}
        </div>
      </section>
      <FaqContact />
    </main>
  );
}
