import { whoWeAre } from "@/lib/content/pages";
import FeatureBlocks from "./FeatureBlocks";
import SectionHeading from "./SectionHeading";
import TwoColumn from "./TwoColumn";

export default function WhoWeAre() {
  return (
    <TwoColumn image="/images/page-about-story.jpeg" alt={whoWeAre.title}>
      <SectionHeading eyebrow={whoWeAre.eyebrow} title={whoWeAre.title} align="left" />
      <div className="mt-8 space-y-5 text-[16px] leading-7 text-cream">
        {whoWeAre.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <FeatureBlocks />
    </TwoColumn>
  );
}
