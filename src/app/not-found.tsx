import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

// Note: this file is at app/not-found.tsx and uses the root layout (html/body/fonts)
// but not the (site) route group layout, so Nav and Footer are included directly.

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
        <p className="mb-4 font-mono text-sm tracking-widest text-[var(--color-text-muted)] uppercase">
          404
        </p>
        <h1 className="mb-4 text-[var(--color-text-primary)]">
          Page not found
        </h1>
        <p className="mb-8 max-w-sm text-base leading-relaxed text-[var(--color-text-muted)]">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been
          moved.
        </p>
        <Link
          href="/"
          className="font-medium text-[var(--color-accent)] hover:underline"
        >
          ← Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
