import EntryList from "@/components/EntryList";
import { getEntries } from "@/lib/content";
import { education, experience, projects, site } from "@/lib/site";

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="scroll-mt-6 text-2xl font-bold">
        {title}
      </h2>
      {children}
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
      <p className="label">{site.name}</p>
      <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        Solutions architect with a background in software engineering, data and test.
      </h1>
      <p className="mt-5 text-lg text-muted">
        I lead discovery workshops, shape proposals and align technical solutions with
        business objectives. This site is a short CV, and a place to write about what
        I&apos;m learning.
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        {/* Plain links: these are redirects, so there is no page to prefetch. */}
        <li><a href="/cv" className="inline-block py-1">CV (PDF)</a></li>
        <li><a href="/github" className="inline-block py-1">GitHub</a></li>
        <li><a href="/linkedin" className="inline-block py-1">LinkedIn</a></li>
      </ul>

      <Section id="experience" title="Experience">
        <ol className="divide-y divide-rule">
          {experience.map((job) => (
            <li key={job.dates} className="py-5">
              <p className="label">{job.dates}</p>
              <h3 className="mt-1 font-semibold">
                {job.role}, {job.org}
              </h3>
              <p className="mt-1 text-muted">{job.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="divide-y divide-rule">
          {projects.map((project) => (
            <li key={project.name} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold">{project.name}</h3>
                <p className="label">{project.status}</p>
              </div>
              <p className="mt-1 text-muted">{project.text}</p>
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
        <ul className="divide-y divide-rule">
          {education.map((item) => (
            <li key={item.school} className="py-5">
              <p className="label">{item.dates}</p>
              <h3 className="mt-1 font-semibold">{item.school}</h3>
              <p className="mt-1 text-muted">{item.course}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <p className="mt-5">
          Email me at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </Section>
    </>
  );
}
