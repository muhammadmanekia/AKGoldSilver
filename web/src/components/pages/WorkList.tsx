import Image from "next/image";
import Link from "next/link";
import { recentWorkList } from "@/lib/content/pages";

export default function WorkList() {
  return (
    <section className="bg-surface px-5 py-[60px] md:px-10">
      <div className="grid gap-6">
        {recentWorkList.items.map((item) => (
          <article key={item.slug} className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-card sm:w-[220px]">
              <Image src="/images/page-checkin.jpg" alt={item.title} fill sizes="220px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <h3 className="font-heading text-[22px] font-medium text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-ink-muted">{item.summary}</p>
              <Link href={`/check-ins/${item.slug}`} className="mt-4 inline-block text-[14px] font-medium text-gold-ink">
                Carrollton &gt;&gt;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
