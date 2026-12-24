import Link from "next/link";
import EntryMeta from "./EntryMeta";

export default function EntryList({ entries, headingLevel: Heading = "h3" }) {
  return (
    <ol className="space-y-6">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Heading className="text-lg font-bold leading-snug">
            <Link href={entry.href}>{entry.title}</Link>
          </Heading>
          <EntryMeta entry={entry} />
          <p className="mt-1">{entry.summary}</p>
        </li>
      ))}
    </ol>
  );
}
