import { reviews, reviewsHeading } from "@/lib/site";
import { GoogleGIcon, StarIcon } from "./icons";
import ReviewsSlider from "./ReviewsSlider";

export function Stars({ className }: { className: string }) {
  return (
    <span className="flex gap-px text-gold" aria-label="5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={className} />
      ))}
    </span>
  );
}

export function ReviewCard({ quote, name }: { quote: string; name: string }) {
  return (
    <>
      <p className="mb-2.5 text-[15px] italic leading-[22.5px] text-cream">&quot;{quote}&quot;</p>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 text-[14px] font-medium text-muted">
          <GoogleGIcon className="h-4 w-4 shrink-0" />– {name}
        </span>
        <Stars className="h-3.5 w-3.5" />
      </div>
    </>
  );
}

export default function Reviews() {
  return (
    <section className="flex flex-col bg-panel px-5 py-5 lg:flex-row lg:items-center lg:px-10">
      <div className="shrink-0 border-b border-white/10 pb-4 lg:min-w-[220px] lg:border-b-0 lg:pb-0 lg:pr-6">
        <p className="font-heading text-[20px] font-medium leading-[26px] tracking-[0.4px]">
          <span className="text-cream">{reviewsHeading.line1}</span>
          <br />
          <span className="text-gold">{reviewsHeading.line2}</span>
        </p>
        <div className="mt-2.5">
          <Stars className="h-[26px] w-[26px]" />
        </div>
      </div>
      {/* Below 1025px the live site shows the first 3 reviews stacked, no animation */}
      <div className="lg:hidden">
        {reviews.slice(0, 3).map((r) => (
          <div key={r.name} className="border-b border-white/10 py-3 last:border-b-0">
            <ReviewCard {...r} />
          </div>
        ))}
      </div>
      <ReviewsSlider />
    </section>
  );
}
