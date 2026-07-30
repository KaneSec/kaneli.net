import type { Role } from "@/content/experience";

interface RoleCardProps {
  role: Role;
}

export default function RoleCard({ role }: RoleCardProps) {
  const dateRange = role.endDate
    ? `${role.startDate} – ${role.endDate}`
    : `${role.startDate} – Present`;

  return (
    <article className="relative pl-10">
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-accent)] bg-white"
        aria-hidden="true"
      />

      {/* Header */}
      <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
          {role.company}
        </h3>
        {role.location && (
          <span className="font-mono text-xs text-[var(--color-text-muted)]">
            {role.location}
          </span>
        )}
      </div>
      <p className="mb-1 text-sm font-medium text-[var(--color-accent)]">
        {role.title}
      </p>
      <p className="mb-4 font-mono text-xs text-[var(--color-text-muted)]">
        {dateRange}
      </p>

      {/* Description */}
      {role.description && (
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-[var(--color-text-primary)]">
          {role.description}
        </p>
      )}

      {/* Key Responsibilities */}
      {role.responsibilities && role.responsibilities.length > 0 && (
        <div className="mb-6">
          <h4 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
            Key Responsibilities
          </h4>
          <ul className="flex flex-col gap-2" role="list">
            {role.responsibilities.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-primary)]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Projects */}
      {role.projects && role.projects.length > 0 && (
        <div className="mb-6">
          <h4 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
            Projects
          </h4>
          <ul className="flex flex-col gap-4" role="list">
            {role.projects.map((project) => (
              <li key={project.name} className="border-l-2 border-[var(--color-border)] pl-4">
                <p className="mb-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  {project.name}
                </p>
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Awards */}
      {role.awards && role.awards.length > 0 && (
        <div className="mb-6">
          <h4 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
            Awards & Recognition
          </h4>
          <ul className="flex flex-col gap-3" role="list">
            {role.awards.map((award) => (
              <li key={`${award.name}-${award.year}`} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {award.name}
                </span>
                {award.status && (
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                    {award.status}
                  </span>
                )}
                {award.peerNominated && (
                  <span className="inline-flex items-center rounded-full border border-[var(--color-border)] px-2.5 py-0.5 text-xs text-[var(--color-text-muted)]">
                    Peer-nominated
                  </span>
                )}
                {award.year && (
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    {award.year}
                  </span>
                )}
                {award.description && (
                  <span className="w-full text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {award.description}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
