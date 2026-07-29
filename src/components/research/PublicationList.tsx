import type { Publication } from "@/content/publications";
import PublicationEntry from "./PublicationEntry";
import EmptyState from "@/components/ui/EmptyState";

interface PublicationListProps {
  publications: Publication[];
}

export default function PublicationList({ publications }: PublicationListProps) {
  if (publications.length === 0) {
    return (
      <EmptyState
        title="Publications coming soon"
        description="A full list of publications is being prepared. Visit Google Scholar for the current list."
      />
    );
  }

  const sorted = [...publications].sort((a, b) => b.year - a.year);

  return (
    <div>
      {sorted.map((pub) => (
        <PublicationEntry key={pub.id} publication={pub} />
      ))}
    </div>
  );
}
