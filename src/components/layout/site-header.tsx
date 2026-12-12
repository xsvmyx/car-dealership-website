import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-brand text-brand-foreground transition-transform group-hover:-rotate-6">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
              aria-hidden="true"
            >
              <path
                d="M5 17.5 9.5 6.5h5L19 17.5h-3.1l-.8-2.2H8.9l-.8 2.2H5Z"
                fill="currentColor"
              />
              <path d="M9.7 12.9h4.6L12 8.6l-2.3 4.3Z" fill="var(--brand)" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight">
              Meridian
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted">
              Motors
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          <Link
            href="/#inventory"
            className="transition-colors hover:text-foreground"
          >
            Inventory
          </Link>
          <Link
            href="/#why-us"
            className="transition-colors hover:text-foreground"
          >
            Why Meridian
          </Link>
          <Link
            href="/#contact"
            className="transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/#inventory"
          className={buttonClasses("primary", "sm", "group")}
        >
          Browse cars
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </header>
  );
}
