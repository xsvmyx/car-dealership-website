import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance">
        That vehicle isn&apos;t in our showroom.
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The listing may have sold or the link may be out of date. Explore the
        rest of our inventory instead.
      </p>
      <Link href="/#inventory" className={buttonClasses("primary", "lg", "mt-8")}>
        <ArrowLeft className="size-4" />
        Back to inventory
      </Link>
    </div>
  );
}
