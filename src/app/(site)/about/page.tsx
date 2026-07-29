import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import profile from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Kane Li — Data Science and AI leader, researcher, educator and writer.",
};

export default function AboutPage() {
  const { name, affiliation, bio, expertise, education, links } = profile;

  return (
    <>
      <PageHeader eyebrow="About" title={name} />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-3">

          {/* Main column */}
          <div className="flex flex-col gap-12 lg:col-span-2">

            {/* Bio */}
            {bio && (
              <section aria-labelledby="about-bio">
                <h2
                  id="about-bio"
                  className="mb-4 text-[var(--color-text-primary)]"
                >
                  Biography
                </h2>
                <p className="text-base leading-relaxed text-[var(--color-text-primary)]">
                  {bio}
                </p>
              </section>
            )}

            {/* Key Skills & Expertise */}
            {expertise && expertise.length > 0 && (
              <section aria-labelledby="about-expertise">
                <h2
                  id="about-expertise"
                  className="mb-4 text-[var(--color-text-primary)]"
                >
                  Key Skills &amp; Expertise
                </h2>
                <ul className="flex flex-col gap-3" role="list">
                  {expertise.map((item) => (
                    <li
                      key={item.category}
                      className="text-sm leading-relaxed"
                    >
                      <span className="font-semibold text-[var(--color-text-primary)]">
                        {item.category}
                      </span>
                      <span className="text-[var(--color-text-muted)]">
                        {`: ${item.skills.join(", ")}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Education */}
            {education && education.length > 0 && (
              <section aria-labelledby="about-education">
                <h2
                  id="about-education"
                  className="mb-4 text-[var(--color-text-primary)]"
                >
                  Education
                </h2>
                <ul className="flex flex-col gap-4" role="list">
                  {education.map((ed) => (
                    <li
                      key={`${ed.degree}-${ed.institution}`}
                      className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5"
                    >
                      <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                        {ed.degree}
                      </span>
                      <span className="text-sm text-[var(--color-text-muted)]">
                        {ed.institution}
                      </span>
                      {ed.year && (
                        <span className="font-mono text-xs text-[var(--color-text-muted)]">
                          {ed.year}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-8">
            {affiliation && (
              <div>
                <h3 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
                  Affiliation
                </h3>
                <p className="text-sm text-[var(--color-text-primary)]">
                  {affiliation}
                </p>
              </div>
            )}

            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
                Profiles
              </h3>
              <ul className="flex flex-col gap-2" role="list">
                <li>
                  <a
                    href={links.scholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-accent)] hover:underline"
                  >
                    Google Scholar ↗
                  </a>
                </li>
                {links.linkedin && (
                  <li>
                    <a
                      href={links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--color-accent)] hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
