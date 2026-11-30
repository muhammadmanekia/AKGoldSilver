import { CheckCircleIcon, DiamondIcon, PeopleIcon } from "@/components/home/icons";
import { whoWeAre } from "@/lib/content/pages";

const icons = [DiamondIcon, PeopleIcon, CheckCircleIcon];

export default function FeatureBlocks() {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-0">
      {whoWeAre.features.map((f, i) => {
        const Icon = icons[i % icons.length];
        return (
          <div key={f.title} className="md:border-l md:border-white/20 md:px-5 md:first:border-l-0 md:first:pl-0">
            <Icon className="h-8 w-8 text-gold" />
            <h3 className="mt-3 text-[16px] font-bold text-cream">{f.title}</h3>
            <p className="mt-1 text-[14px] leading-5 text-muted">{f.text}</p>
          </div>
        );
      })}
    </div>
  );
}
