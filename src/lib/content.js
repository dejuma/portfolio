import { readdir } from "node:fs/promises";
import path from "node:path";

// Drafts show up locally and on Vercel previews, never on the live site.
const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview";

const loaders = {
  learning: (slug) => import(`@/content/learning/${slug}.mdx`),
  architecture: (slug) => import(`@/content/architecture/${slug}.mdx`),
};

function checkMeta(meta, file) {
  const problems = ["title", "summary"].filter((key) => !meta?.[key]);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta?.date ?? "")) problems.push("date (YYYY-MM-DD)");
  if (!Array.isArray(meta?.tags)) problems.push("tags (a list)");
  if (problems.length) {
    throw new Error(`${file}: missing or invalid meta: ${problems.join(", ")}`);
  }
}

/** Every visible entry in a section, newest first. */
export async function getEntries(section) {
  const files = await readdir(path.join(process.cwd(), "src/content", section));
  const entries = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const slug = file.replace(/\.mdx$/, "");
        const { default: Content, meta } = await loaders[section](slug);
        checkMeta(meta, `${section}/${file}`);
        return { slug, href: `/${section}/${slug}`, Content, ...meta };
      }),
  );
  return entries
    .filter((entry) => showDrafts || !entry.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getEntry(section, slug) {
  return (await getEntries(section)).find((entry) => entry.slug === slug);
}
