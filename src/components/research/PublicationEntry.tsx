import type { Publication } from "@/content/publications";

interface PublicationEntryProps {
  publication: Publication;
}

export default function PublicationEntry({ publication }: PublicationEntryProps) {
  const href = publication.doi
    ? `https://doi.org/${publication.doi}`
    : publication.url;

  return (
    <article className="grid grid-cols-[3rem_1fr] gap-x-6 border-b border-[var(--color-border)] py-5 last:border-b-0">
      {/* Year */}
      <span className="pt-0.5 font-mono text-sm text-[var(--color-text-muted)]">
        {publication.year}
      </span>

      {/* Content */}
      <div>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold leading-snug text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent)]"
          >
            {publication.title}
          </a>
        ) : (
          <p className="text-sm font-semibold leading-snug text-[var(--color-text-primary)]">
            {publication.title}
          </p>
        )}
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          {publication.authors}
        </p>
        <p className="mt-0.5 text-sm italic text-[var(--color-text-muted)]">
          {publication.venue}
        </p>
      </div>
    </article>
  );
}
