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
      <h1 className="mb-3 text-3xl font-extrabold leading-tight sm:text-4xl sm:leading-tight tracking-tight">{entry.title}</h1>
      <div className="columns mt-6 md:mt-10">
        <div className="mb-8">
          <EntryMeta entry={entry} />
          <p className="mt-3 text-lg leading-snug text-muted">{entry.summary}</p>
        </div>
        <div className="min-w-0">
          <div className="[&>:first-child]:mt-0">
            <Content />
          </div>
          <p className="mt-14 border-t border-rule pt-5">
            <Link href={`/${section}`}>{backLabel}</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
