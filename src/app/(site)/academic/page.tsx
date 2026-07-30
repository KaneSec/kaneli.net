import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import AcademicRole from "@/components/academic/AcademicRole";
import PublicationList from "@/components/research/PublicationList";
import EmptyState from "@/components/ui/EmptyState";
import academic from "@/content/academic";
import publications from "@/content/publications";
import profile from "@/content/profile";

export const metadata: Metadata = {
  title: "Academic",
  description:
    "Teaching, publications and research — Kane Li.",
};

export default function AcademicPage() {
  return (
    <>
      <PageHeader eyebrow="Teaching & Research" title="Academic" />
      <div className="mx-auto max-w-5xl px-6 py-16 flex flex-col gap-20">

        {/* ── Teaching ─────────────────────────────────────────── */}
        <section aria-labelledby="section-teaching">
          <h2
            id="section-teaching"
            className="mb-10 text-[var(--color-text-primary)]"
          >
            Teaching
          </h2>
          {academic.length > 0 ? (
            <ol
              className="relative flex flex-col gap-12 border-l border-[var(--color-border)]"
              aria-label="Academic timeline"
            >
              {academic.map((role) => (
                <li key={role.id}>
                  <AcademicRole role={role} />
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState
              title="Teaching history coming soon"
              description="Academic roles and course history are being prepared."
            />
          )}
        </section>

        <hr className="border-t border-[var(--color-border)]" />

        {/* ── Publications ─────────────────────────────────────── */}
        <section aria-labelledby="section-publications">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="section-publications"
              className="text-[var(--color-text-primary)]"
            >
              Publications
            </h2>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-[var(--color-accent)] hover:underline"
            >
              Google Scholar ↗
            </a>
          </div>
          <PublicationList publications={publications} />
        </section>

      </div>
    </>
  );
}

