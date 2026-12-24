import SectionIndex from "@/components/SectionIndex";

const intro = "Case studies: the context, the options, the decision and its trade-offs.";

export const metadata = { title: "Architecture", description: intro };

export default function ArchitecturePage() {
  return (
    <SectionIndex
      section="architecture"
      title="Architecture"
      intro={intro}
      empty="The first case study is on its way."
    />
  );
}
