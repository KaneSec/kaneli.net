import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Timeline from "@/components/experience/Timeline";
import EmptyState from "@/components/ui/EmptyState";
import experience from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Industry experience, roles, projects and awards — Kane Li.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Industry"
        title="Experience"
      />
      <div className="mx-auto max-w-5xl px-6 py-16">
        {experience.length > 0 ? (
          <Timeline roles={experience} />
        ) : (
          <EmptyState
            title="Experience coming soon"
            description="Career history and project details are being prepared."
          />
        )}
      </div>
    </>
  );
}
