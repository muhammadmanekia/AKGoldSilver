"use client";

import { useEffect, useRef, useState } from "react";
import { stats, statsDurationMs } from "@/lib/site";
import { DiamondIcon, HandshakeIcon, PeopleIcon, ThumbsUpIcon } from "./icons";

const icons = [HandshakeIcon, DiamondIcon, PeopleIcon, ThumbsUpIcon];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / statsDurationMs, 1);
        setValue(Math.floor(target * t));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <p ref={ref} className="mt-3 text-[40px] font-medium leading-tight text-ink">
      {value.toLocaleString("en-US")}
      {suffix}
    </p>
  );
}

export default function Stats() {
  return (
    <section className="bg-surface p-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {stats.map((s, i) => {
          const Icon = icons[i];
          return (
            <div key={s.label} className="flex flex-col items-center px-5 text-center lg:border-r lg:border-line lg:last:border-r-0">
              <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-gold text-dark-text">
                <Icon className="h-6 w-6" />
              </span>
              <Counter target={s.target} suffix={s.suffix} />
              <p className="mt-1 text-[16px] font-medium text-gold-ink">{s.label}</p>
              <p className="mt-2 text-[15px] leading-[22.5px] text-ink-muted">{s.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
