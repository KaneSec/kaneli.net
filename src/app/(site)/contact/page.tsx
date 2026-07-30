import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import profile from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kane Li.",
};

export default function ContactPage() {
  const { links } = profile;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        intro="Open to Data Science and AI leadership opportunities, collaborations and other professional enquiries. I'd be pleased to hear from you."
      />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex max-w-lg flex-col gap-10">

          {/* Email */}
          <section aria-labelledby="contact-email">
            <h2
              id="contact-email"
              className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase"
            >
              Email
            </h2>
            {links.email ? (
              <a
                href={`mailto:${links.email}`}
                className="text-base font-medium text-[var(--color-accent)] hover:underline"
              >
                {links.email}
              </a>
            ) : (
              <p className="text-sm text-[var(--color-text-muted)]">
                Contact details will be published shortly.
              </p>
            )}
          </section>

          {/* Profiles */}
          <section aria-labelledby="contact-profiles">
            <h2
              id="contact-profiles"
              className="mb-3 font-mono text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase"
            >
              Profiles
            </h2>
            <ul className="flex flex-col gap-3" role="list">
              <li>
                <a
                  href={links.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[var(--color-accent)] hover:underline"
                >
                  Google Scholar ↗
                </a>
              </li>
              {links.linkedin && (
                <li>
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[var(--color-accent)] hover:underline"
                  >
                    LinkedIn ↗
                  </a>
                </li>
              )}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
