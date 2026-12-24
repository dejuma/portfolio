import EntryList from "./EntryList";
import { getEntries } from "@/lib/content";

export default async function SectionIndex({ section, title, intro, empty }) {
  const entries = await getEntries(section);
  return (
    <div className="columns">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold sm:text-4xl tracking-tight">{title}</h1>
        <p className="mt-3 text-lg text-muted">{intro}</p>
      </div>
      {entries.length > 0 ? (
        <EntryList entries={entries} headingLevel="h2" />
      ) : (
        <p>{empty}</p>
      )}
    </div>
  );
}
