import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-padding grid min-h-[60vh] place-items-center">
      <div className="max-w-md rounded-[1.6rem] border border-lumora-brown/10 bg-white/85 p-8 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">404</p>
        <h1 className="mt-2 font-display text-4xl">Page Not Found</h1>
        <p className="mt-3 text-sm text-lumora-muted">
          The page you were looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="btn-sheen mt-6 inline-flex rounded-xl bg-lumora-brown px-5 py-2.5 text-sm font-semibold text-lumora-white"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
