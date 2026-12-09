import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";

const description =
  "Explore Kane Li’s personal projects, including Railmap, an interactive guide to Melbourne and Sydney’s rail networks.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: {
    title: "Projects | Kane Li",
    description,
    url: "https://kaneli.net/projects",
  },
};

const linkClass = "font-medium text-[var(--color-accent)] underline underline-offset-4";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />
      <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <section aria-labelledby="visual-brevity-heading">
          <h2 id="visual-brevity-heading">Visual Brevity</h2>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Visual Brevity is a home for my personal projects, starting with Railmap.
          </p>
          <p className="mt-3">
            <a href="https://www.visualbrevity.com/" className={linkClass}>
              Visit Visual Brevity <span aria-hidden="true">↗</span>
            </a>
          </p>

          <article
            aria-labelledby="railmap-heading"
            className="mt-6 grid overflow-hidden rounded-xl border border-[var(--color-border)] bg-white md:grid-cols-[3fr_2fr]"
          >
            <div className="flex items-center bg-[#f5f8f7]">
              <Image
                src="/projects/railmap.png"
                alt="Railmap homepage showing rail network previews for Melbourne and Sydney"
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 586px, (min-width: 768px) 60vw, 100vw"
                className="aspect-[2.15] w-full object-cover object-top"
              />
            </div>
            <div className="self-center p-6 sm:p-8">
              <h3 id="railmap-heading">Railmap</h3>
              <p className="mt-2 text-[var(--color-text-muted)]">
                Explore interactive rail maps for Melbourne and Sydney, covering
                metro, suburban and regional services.
              </p>
              <p className="mt-4">
                <a href="https://railmap.visualbrevity.com/" className={linkClass}>
                  Explore Railmap <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </article>
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            Map data ©{" "}
            <a href="https://www.openstreetmap.org/copyright" className={linkClass}>
              OpenStreetMap contributors
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
