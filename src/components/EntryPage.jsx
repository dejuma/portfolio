import Link from "next/link";
import { notFound } from "next/navigation";
import EntryMeta from "./EntryMeta";
import { getEntry } from "@/lib/content";

export default async function EntryPage({ section, slug, backLabel }) {
  const entry = await getEntry(section, slug);
  if (!entry) notFound();
  const { Content } = entry;

  return (
    <article>
      <EntryMeta entry={entry} />
      <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight">{entry.title}</h1>
      <p className="mt-4 text-lg text-muted">{entry.summary}</p>
      <Content />
      <p className="mt-14 border-t border-rule pt-5">
        <Link href={`/${section}`}>{backLabel}</Link>
      </p>
    </article>
  );
}
