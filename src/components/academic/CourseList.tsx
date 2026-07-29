import type { Course } from "@/content/academic";
import ExpandableSection from "@/components/ui/ExpandableSection";

interface CourseListProps {
  courses: Course[];
}

export default function CourseList({ courses }: CourseListProps) {
  if (courses.length === 0) return null;

  const label = `Show ${courses.length} course${courses.length === 1 ? "" : "s"}`;

  return (
    <ExpandableSection label={label}>
      <ul className="flex flex-col gap-3" role="list">
        {courses.map((course, i) => (
          <li
            key={course.code ?? `${course.name}-${i}`}
            className="flex flex-col gap-0.5"
          >
            <div className="flex flex-wrap items-baseline gap-x-3">
              {course.code && (
                <span className="font-mono text-xs text-[var(--color-text-muted)]">
                  {course.code}
                </span>
              )}
              <span className="text-sm text-[var(--color-text-primary)]">
                {course.name}
              </span>
            </div>
            {course.periods && (
              <span className="font-mono text-xs text-[var(--color-text-muted)]">
                {course.periods}
              </span>
            )}
          </li>
        ))}
      </ul>
    </ExpandableSection>
  );
}
