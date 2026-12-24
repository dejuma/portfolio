import Link from "next/link";
import EntryMeta from "./EntryMeta";

export default function EntryList({ entries, headingLevel: Heading = "h3" }) {
  return (
    <ol className="divide-y divide-rule">
      {entries.map((entry) => (
        <li key={entry.slug} className="py-5">
          <EntryMeta entry={entry} />
          <Heading className="mt-1 font-semibold">
            <Link href={entry.href}>{entry.title}</Link>
          </Heading>
          <p className="mt-1 text-muted">{entry.summary}</p>
        </li>
      ))}
    </ol>
  );
}
