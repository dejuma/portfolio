import SectionIndex from "@/components/SectionIndex";

const intro = "Notes on what I'm learning, newest first.";

export const metadata = { title: "Learning", description: intro };

export default function LearningPage() {
  return (
    <SectionIndex
      section="learning"
      title="Learning"
      intro={intro}
      empty="The first post is on its way."
    />
  );
}
