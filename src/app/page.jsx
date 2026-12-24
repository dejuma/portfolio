import CareerCircuit from "@/components/CareerCircuit";
import EntryList from "@/components/EntryList";
import { getEntries } from "@/lib/content";
import { education, experience, projects, site } from "@/lib/site";

const profileLinks = [
  { href: "/cv", label: "CV (PDF)" },
  { href: "/github", label: "GitHub" },
  { href: "/linkedin", label: "LinkedIn" },
];

// The heading column matches the career diagram's, so all the text lines up.
function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="columns mt-16">
      <h2 id={id} className="mb-4 scroll-mt-6 text-2xl font-bold leading-tight">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export default async function Home() {
  const [learning, architecture] = await Promise.all([
    getEntries("learning"),
    getEntries("architecture"),
  ]);

  return (
    <>
      <h1 className="text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">
        {site.name}
      </h1>
      <p className="mt-5 max-w-4xl text-xl leading-snug sm:text-2xl sm:leading-snug">
        Solutions architect with a background in software engineering, data and test.
      </p>
      <p className="mt-4 max-w-2xl text-muted">
        I lead discovery workshops, shape proposals and align technical solutions with
        business objectives. This site is a short CV, and a place to write about what
        I&apos;m learning.
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        {/* Plain links: these are redirects, so there is no page to prefetch. */}
        {profileLinks.map(({ href, label }) => (
          <li key={href}>
            <a href={href} target="_blank" className="inline-block py-1">
              {label}
              <span className="sr-only">, opens in a new tab</span>
            </a>
          </li>
        ))}
      </ul>

      <section aria-labelledby="experience" className="mt-16">
        <h2 id="experience" className="mb-8 scroll-mt-6 text-2xl font-bold leading-tight">
          Experience
        </h2>
        <CareerCircuit jobs={experience} />
      </section>

      <Section id="projects" title="Projects">
        <ul className="space-y-6">
          {projects.map((project) => (
            <li key={project.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-bold leading-snug">{project.name}</h3>
                <p className="label">{project.status}</p>
              </div>
              <p className="mt-1">{project.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {learning.length > 0 && (
        <Section id="learning" title="Latest learning">
          <EntryList entries={learning.slice(0, 3)} />
        </Section>
      )}

      {architecture.length > 0 && (
        <Section id="architecture" title="Latest case studies">
          <EntryList entries={architecture.slice(0, 3)} />
        </Section>
      )}

      <Section id="education" title="Education">
        <ul className="space-y-6">
          {education.map((item) => (
            <li key={item.school}>
              <h3 className="text-lg font-bold leading-snug">{item.school}</h3>
              <p className="label mt-1">{item.dates}</p>
              <p className="mt-1">{item.course}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <p>
          Email me at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </Section>
    </>
  );
}
