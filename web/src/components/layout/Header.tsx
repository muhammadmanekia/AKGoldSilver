import Image from "next/image";
import Link from "next/link";
import { contact, images, nav, siteName } from "@/lib/site";
import DesktopNavItem from "./DesktopNavItem";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[var(--header-h)] items-center justify-between border-b border-line bg-surface px-5 md:px-10 md:pb-[15px] md:pt-[30px]">
      <Link href="/" className="shrink-0">
        <Image
          src={images.logo}
          alt={siteName}
          width={960}
          height={304}
          priority
          className="h-auto w-[190px] md:w-[250px]"
        />
      </Link>

      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center">
          {nav.map((item) => (
            <DesktopNavItem key={item.label} item={item} />
          ))}
        </ul>
      </nav>

      <div className="hidden items-center gap-6 md:flex">
        <a href={contact.phoneHref} className="text-[16px] text-gold-ink">
          {contact.phone}
        </a>
        <Link
          href="/contact"
          className="flex h-[45px] w-[228px] items-center justify-center rounded-card bg-gold text-[16px] font-medium text-dark-text"
        >
          Contact Us
        </Link>
      </div>

      <MobileNav />
    </header>
  );
}
