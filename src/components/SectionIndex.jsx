import EntryList from "./EntryList";
import { getEntries } from "@/lib/content";

export default async function SectionIndex({ section, title, intro, empty }) {
  const entries = await getEntries(section);
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mb-6 mt-3 text-lg text-muted">{intro}</p>
      {entries.length > 0 ? (
        <EntryList entries={entries} headingLevel="h2" />
      ) : (
        <p className="border-t border-rule py-5">{empty}</p>
      )}
    </>
  );
}
