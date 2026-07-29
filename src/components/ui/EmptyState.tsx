interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "Content coming soon",
  description,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      <div className="mb-4 h-px w-12 bg-[var(--color-accent)]" aria-hidden="true" />
      <p className="text-lg font-semibold text-[var(--color-text-primary)]">
        {title}
      </p>
      {description && (
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
          {description}
        </p>
      )}
    </div>
  );
}
