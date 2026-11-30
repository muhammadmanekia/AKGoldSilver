import Image from "next/image";
import type { ReactNode } from "react";

// Left-aligned text column beside a rounded photo; stacks on mobile.
export default function TwoColumn({ image, alt, children }: { image: string; alt: string; children: ReactNode }) {
  return (
    <section className="bg-surface px-5 py-[60px] md:px-10">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0 text-left">{children}</div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card">
          <Image src={image} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
