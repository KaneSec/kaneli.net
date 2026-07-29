import type { AcademicRole as AcademicRoleType } from "@/content/academic";
import CourseList from "./CourseList";

interface AcademicRoleProps {
  role: AcademicRoleType;
}

export default function AcademicRole({ role }: AcademicRoleProps) {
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

      <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
          {role.institution}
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
      {role.department && (
        <p className="mb-1 text-sm text-[var(--color-text-muted)]">
          {role.department}
        </p>
      )}
      <p className="mb-4 font-mono text-xs text-[var(--color-text-muted)]">
        {dateRange}
      </p>

      {role.description && (
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-[var(--color-text-primary)]">
          {role.description}
        </p>
      )}

      {role.courses && role.courses.length > 0 && (
        <div className="mb-6">
          <CourseList courses={role.courses} />
        </div>
      )}
    </article>
  );
}
