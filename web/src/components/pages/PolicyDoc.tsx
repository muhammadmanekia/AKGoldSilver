import { privacyBlocks, privacyTitle } from "@/lib/content/privacy";

type Block = (typeof privacyBlocks)[number];

export default function PolicyDoc() {
  // Group consecutive list items into one <ul>.
  const groups: (Block | Block[])[] = [];
  for (const b of privacyBlocks) {
    const last = groups[groups.length - 1];
    if (b.t === "li" && Array.isArray(last)) last.push(b);
    else groups.push(b.t === "li" ? [b] : b);
  }
  return (
    <section className="bg-surface px-5 pb-[60px] pt-[60px] md:px-10">
      <div className="mx-auto max-w-[900px] text-ink">
        <h1 className="font-heading text-[46px] font-semibold leading-[1.2]">{privacyTitle}</h1>
        <div className="mt-6 space-y-4 text-[16px] leading-7">
          {groups.map((g, i) =>
            Array.isArray(g) ? (
              <ul key={i} className="list-disc space-y-2 pl-6 text-ink-muted">
                {g.map((li) => (
                  <li key={li.x}>{li.x}</li>
                ))}
              </ul>
            ) : g.t === "h" ? (
              <h2 key={i} className="pt-4 font-heading text-[26px] font-medium text-gold-ink">
                {g.x}
              </h2>
            ) : (
              <p key={i}>{g.x}</p>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
