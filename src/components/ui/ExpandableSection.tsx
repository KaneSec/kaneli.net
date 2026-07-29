"use client";

import { useState, useId } from "react";

interface ExpandableSectionProps {
  /** Button label when collapsed, e.g. "Show 8 courses" */
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function ExpandableSection({
  label,
  children,
  defaultOpen = false,
}: ExpandableSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded font-mono text-xs text-[var(--color-accent)] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)]"
      >
        <span
          className="inline-block transition-transform duration-150"
          style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          ›
        </span>
        {open ? "Hide" : label}
      </button>

      {open && (
        <div id={contentId} className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
}
