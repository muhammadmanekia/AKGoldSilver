import Image from "next/image";
import Link from "next/link";
import { contact, footer, hours, hero, images, locations, siteName } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-surface text-ink-muted">
      <div className="grid grid-cols-1 gap-10 border-t border-line px-5 py-12 md:px-10 lg:grid-cols-[30%_1fr_auto] lg:gap-0">
        <div className="lg:border-r lg:border-line lg:pr-8">
          <Image src={images.logo} alt={siteName} width={960} height={304} className="h-auto w-[280px]" />
          <p className="mt-5 text-[15px] leading-6">{footer.paragraph}</p>
          <a
            href={contact.phoneHref}
            className="mt-5 inline-flex h-[45px] items-center gap-2 rounded-full bg-gold px-6 text-[16px] font-medium text-dark-text"
          >
            <PhoneIcon />
            {hero.callCta}
          </a>
        </div>

        <div className="text-[15px] leading-6 lg:px-8">
          <h3 className="font-bold text-ink">{footer.contactTitle}</h3>
          <p className="mt-3">{contact.addressName}</p>
          {locations.map((l) => (
            <p key={l.name}>
              {l.street}, {l.cityStateZip}
            </p>
          ))}
          <p className="mt-2">
            Call Us: <a href={contact.phoneHref} className="text-gold-ink">{contact.phone}</a>
          </p>
          <p>
            Email Us: <a href={contact.emailHref} className="break-all text-gold-ink">{contact.email}</a>
          </p>
          <h3 className="mt-6 font-bold text-ink">{footer.hoursTitle}</h3>
          <p className="mt-3 flex justify-between gap-4">
            <span>{hours.days}</span>
            <span>{hours.time}</span>
          </p>
        </div>

        <div className="lg:justify-self-end">
          <iframe
            src={contact.mapEmbedUrl}
            title="AK Gold & Silver Wholesale location"
            width="477"
            height="250"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-[250px] w-full max-w-[477px] rounded-[10px] border-0"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-line px-5 py-5 text-[14px] md:flex-row md:justify-between md:px-10">
        <p>{footer.copyright}</p>
        <Link href={footer.privacy.href}>{footer.privacy.label}</Link>
      </div>
    </footer>
  );
}
