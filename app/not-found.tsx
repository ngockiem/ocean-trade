import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] bg-warm-white flex items-center justify-center px-gutter-md py-section-lg">
      <div className="max-w-lg text-center">
        <span className="block font-label text-label-md uppercase text-ocean-blue mb-3">
          404 — Page Not Found
        </span>
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-4">
          This route could not be located.
        </h1>
        <p className="font-body text-body-lg text-text-muted mb-8">
          Please return to the OceanTrade homepage or explore our seafood and frozen food product catalog.
        </p>
        <Link
          href="/"
          className="btn-sweep btn-sweep-ocean inline-flex items-center gap-2 px-gutter-lg py-3 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
