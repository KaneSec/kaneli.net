// TODO (MDX integration — deferred until first real article is supplied):
//   1. npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx gray-matter
//   2. Rename next.config.ts → next.config.mjs, wrap with createMDX,
//      add pageExtensions: ['js','jsx','ts','tsx','md','mdx']
//   3. Create mdx-components.tsx at project root
//   4. Create src/lib/blog.ts — reads src/content/blog/*.mdx via fs,
//      parses frontmatter with gray-matter, returns sorted post list
//   5. Build src/components/blog/PostCard.tsx and PostMeta.tsx
//   6. Add /blog/[slug]/page.tsx with generateStaticParams
//   7. Replace EmptyState below with PostCard grid

import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import EmptyState from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles on data science, AI, visualisation and education — Kane Li.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader eyebrow="Writing" title="Blog" />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <EmptyState
          title="Articles coming soon"
          description="New articles on data science, AI, visualisation and education will appear here."
        />
      </div>
    </>
  );
}
