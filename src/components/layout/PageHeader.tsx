interface PageHeaderProps {
  title: string;
  /** Displayed in monospace above the title */
  eyebrow?: string;
  /** Paragraph beneath the title */
  intro?: string;
  /** Optional slot for links or badges alongside the intro */
  children?: React.ReactNode;
}

export default function PageHeader({
  title,
  eyebrow,
  intro,
  children,
}: PageHeaderProps) {
  return (
    <div className="border-b border-[var(--color-border)] bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        {eyebrow && (
          <p className="mb-4 font-mono text-sm tracking-widest text-[var(--color-text-muted)] uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="text-[var(--color-text-primary)]">{title}</h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            {intro}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
