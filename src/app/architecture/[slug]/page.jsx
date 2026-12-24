import EntryPage from "@/components/EntryPage";
import { getEntries, getEntry } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getEntries("architecture")).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const entry = await getEntry("architecture", (await params).slug);
  return entry ? { title: entry.title, description: entry.summary } : {};
}

export default async function Page({ params }) {
  return <EntryPage section="architecture" slug={(await params).slug} backLabel="All case studies" />;
}
