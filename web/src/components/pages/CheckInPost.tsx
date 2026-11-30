import { checkIn, checkInSection } from "@/lib/content/pages";
import FeatureBlocks from "./FeatureBlocks";
import SectionHeading from "./SectionHeading";
import TwoColumn from "./TwoColumn";

export default function CheckInPost() {
  return (
    <TwoColumn image="/images/page-checkin.jpg" alt={checkIn.title}>
      <SectionHeading eyebrow={checkInSection.eyebrow} title={checkIn.title} align="left" />
      <p className="mt-8 text-[16px] leading-7 text-cream">{checkIn.summary}</p>
      <FeatureBlocks />
    </TwoColumn>
  );
}
