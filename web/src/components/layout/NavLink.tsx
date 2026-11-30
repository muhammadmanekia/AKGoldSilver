"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// Current page link: gold text with a 2px gold underline under the text
export default function NavLink({ href, className = "", children, ...rest }: ComponentProps<typeof Link>) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "text-gold-ink!" : ""}`}
      {...rest}
    >
      {active ? <span className="border-b-2 border-gold pb-0.5">{children}</span> : children}
    </Link>
  );
}
