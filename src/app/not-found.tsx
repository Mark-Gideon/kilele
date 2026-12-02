import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container max-w-xl py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-4xl font-bold">This path doesn&apos;t reach the peak.</h1>
      <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-dark">Home</Link>
        <Link href="/market" className="btn-primary">Visit the Market</Link>
      </div>
    </div>
  );
}
