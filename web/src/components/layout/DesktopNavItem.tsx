"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { nav } from "@/lib/site";
import { ChevronDown } from "./Icons";
import NavLink from "./NavLink";

const linkClass = "block px-3 py-2 text-[16px] font-medium text-ink";

export default function DesktopNavItem({ item }: { item: (typeof nav)[number] }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const menuId = useId();
  const open = (hovered || focused) && !dismissed;

  return (
    <li
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setDismissed(false);
      }}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setFocused(false);
          setDismissed(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) setDismissed(true);
      }}
    >
      {item.href === "#" ? (
        <button
          type="button"
          className={`${linkClass} flex items-center gap-1`}
          aria-expanded={open}
          aria-controls={item.children ? menuId : undefined}
        >
          {item.label}
          <ChevronDown />
        </button>
      ) : (
        <NavLink href={item.href} className={`${linkClass} ${item.children ? "flex items-center gap-1" : ""}`}>
          {item.label}
          {item.children && <ChevronDown />}
        </NavLink>
      )}
      {item.children && (
        <ul
          id={menuId}
          className={`absolute left-0 top-full min-w-[220px] bg-[#faf9f9] shadow-[0_4px_12px_rgba(0,0,0,.15)] ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          {item.children.map((c) => (
            <li key={c.href} className="border-b border-[#e5e5e5] last:border-b-0">
              <Link href={c.href} className="block px-4 py-3 text-[15px] text-[#333] hover:text-gold-ink">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
