import type { Metadata } from "next";
import Link from "next/link";
import profile from "@/content/profile";

export const metadata: Metadata = {
  title: "Kane Li",
  description: profile.tagline,
};

const navCards = [
  {
    href: "/experience",
    label: "Experience",
    description: "Industry roles, projects and awards.",
  },
  {
    href: "/academic",
    label: "Academic",
    description: "Teaching, publications and research.",
  },
  {
    href: "/blog",
    label: "Blog",
    description: "Articles on data science, AI and education.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <h1 className="mb-6 text-[var(--color-text-primary)]">
            {profile.name}
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed text-[var(--color-text-muted)]">
            {profile.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            {profile.subtags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-sm text-[var(--color-text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bio ────────────────────────────────────────────────── */}
      {profile.bio && (
        <section className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <p className="max-w-2xl text-lg leading-relaxed text-[var(--color-text-primary)]">
              {profile.bio}
            </p>
          </div>
        </section>
      )}

      {/* ── Focus Areas ────────────────────────────────────────── */}
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="mb-10 text-[var(--color-text-primary)]">
            Focus Areas
          </h2>
          <ul
            className="grid gap-px border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2"
            role="list"
          >
            {profile.focusAreas.map((area) => (
              <li
                key={area.title}
                className="bg-white px-8 py-8"
              >
                <h3 className="mb-2 text-base font-semibold text-[var(--color-text-primary)]">
                  {area.title}
                </h3>
                {area.description && (
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {area.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Navigation Cards ───────────────────────────────────── */}
      <section className="bg-[var(--color-surface-subtle)]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="mb-10 text-[var(--color-text-primary)]">Explore</h2>
          <ul className="grid gap-6 sm:grid-cols-3" role="list">
            {navCards.map(({ href, label, description }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex flex-col gap-3 border border-[var(--color-border)] bg-white p-8 transition-shadow hover:shadow-md"
                >
                  <span className="font-serif text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                    {label}
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {description}
                  </span>
                  <span
                    className="mt-auto text-sm font-medium text-[var(--color-accent)]"
                    aria-hidden="true"
                  >
                    View →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
