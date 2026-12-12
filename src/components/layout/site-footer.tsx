import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-24 border-t border-border bg-surface">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-brand-foreground">
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                <path
                  d="M5 17.5 9.5 6.5h5L19 17.5h-3.1l-.8-2.2H8.9l-.8 2.2H5Z"
                  fill="currentColor"
                />
                <path d="M9.7 12.9h4.6L12 8.6l-2.3 4.3Z" fill="var(--brand)" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-tight">
                Meridian Motors
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted">
                Est. 2014
              </span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            A modern dealership built around transparent pricing, inspected
            inventory, and a buying experience you can finish from your phone.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Visit
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted" />
              2140 Harbor Avenue, Suite 100
              <br />
              Portland, OR 97201
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-muted" />
              (503) 555-0142
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-muted" />
              hello@meridianmotors.example
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Explore
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/#inventory" className="transition-colors hover:text-brand">
                Full inventory
              </Link>
            </li>
            <li>
              <Link href="/#why-us" className="transition-colors hover:text-brand">
                Why Meridian
              </Link>
            </li>
            <li>
              <Link href="/#inventory" className="transition-colors hover:text-brand">
                Reserve a vehicle
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© Meridian Motors. All rights reserved.</p>
          <p>Prices exclude tax, title, and registration.</p>
        </div>
      </div>
    </footer>
  );
}
