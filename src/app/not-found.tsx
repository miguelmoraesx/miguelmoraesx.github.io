import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-container flex min-h-svh flex-col justify-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 max-w-3xl text-5xl font-medium tracking-[-0.055em] sm:text-7xl">Page not found.</h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)]">
        The address may have changed or does not exist.
      </p>
      <Link href="/" className="text-link focus-ring mt-10">← Back to home</Link>
    </main>
  );
}
