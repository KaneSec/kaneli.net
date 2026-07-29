import type { Role } from "@/content/experience";
import RoleCard from "./RoleCard";

interface TimelineProps {
  roles: Role[];
}

export default function Timeline({ roles }: TimelineProps) {
  return (
    <ol
      className="relative border-l border-[var(--color-border)] flex flex-col gap-12"
      aria-label="Career timeline"
    >
      {roles.map((role) => (
        <li key={role.id}>
          <RoleCard role={role} />
        </li>
      ))}
    </ol>
  );
}
