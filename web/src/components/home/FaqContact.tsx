import Link from "next/link";
import { contact, contactSection, faqSection, faqs, hours, locations } from "@/lib/site";
import ContactForm from "./ContactForm";
import Faq from "./Faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-[16px] font-medium uppercase text-gold-ink">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-[30px] font-medium leading-[1.2] text-ink">{title}</h2>
      <div className="mx-auto mt-4 h-0.5 w-10 bg-gold" />
    </div>
  );
}

export default function FaqContact() {
  return (
    <section className="grid gap-5 bg-surface px-5 py-[60px] md:px-10 lg:grid-cols-[1fr_2fr]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <div className="rounded-card bg-card p-6">
        <Heading eyebrow={faqSection.eyebrow} title={faqSection.title} />
        <p className="mt-5 text-center text-[15px] leading-6 text-ink-muted">{faqSection.intro}</p>
        <Faq />
      </div>
      <div className="rounded-card bg-card p-6">
        <Heading eyebrow={contactSection.eyebrow} title={contactSection.title} />
        <p className="mx-auto mt-5 max-w-[420px] text-center text-[15px] leading-6 text-ink">{contactSection.intro}</p>
        <div className="mt-6 grid gap-4 xl:grid-cols-[30%_1fr]">
          <div className="rounded-card border border-line p-4 text-[14px] text-ink-muted">
            <p className="text-[16px] font-bold text-ink">{contactSection.callLabel}</p>
            <Link href={contact.phoneHref} className="mt-2 block font-medium text-gold-ink">
              {contact.phone}
            </Link>
            <p className="mt-2">
              {hours.days}&nbsp;&nbsp;{hours.time}
            </p>
            <p className="mt-6 text-[16px] font-bold text-ink">{contactSection.emailLabel}</p>
            <a href={contact.emailHref} className="mt-2 block break-all font-bold text-gold-ink">
              {contact.email}
            </a>
            <p className="mt-2">{contact.responseNote}</p>
            <p className="mt-6 text-[16px] font-bold text-ink">{contactSection.locationLabel}</p>
            {locations.map((l) => (
              <p key={l.name} className="mt-2">
                {l.street}
                <br />
                {l.cityStateZip}
              </p>
            ))}
          </div>
          <div className="rounded-card border border-line p-4">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
