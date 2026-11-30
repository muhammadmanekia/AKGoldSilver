type Props = { eyebrow: string; title: string; as?: "h2" | "h3"; align?: "center" | "left" };

export default function SectionHeading({ eyebrow, title, as: Tag = "h2", align = "center" }: Props) {
  const left = align === "left";
  return (
    <div className={left ? "text-left" : "text-center"}>
      <p className="text-[16px] font-medium uppercase text-gold-ink">{eyebrow}</p>
      <Tag className="mt-3 font-heading text-[30px] font-medium leading-[1.2] text-ink">{title}</Tag>
      <div className={`mt-4 h-0.5 w-10 bg-gold ${left ? "" : "mx-auto"}`} />
    </div>
  );
}
