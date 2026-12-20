import Link from "next/link";

export default function NotFound() {
  return (
    <main className="horizon relative flex min-h-screen items-center overflow-hidden text-ink">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <p className="text-sm text-muted">Error 404</p>
        <h1 className="mt-4 max-w-[16ch] display text-5xl md:text-7xl">
          That page does not exist.
        </h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-muted">
          The link may be old or mistyped. The portfolio is a single page, so
          everything you need is on the home page.
        </p>
        <Link
          href="/"
          className="pill pill-solid mt-10"
        >
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
