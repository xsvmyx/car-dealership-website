import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { CarBrowser } from "@/components/cars/car-browser";
import { buttonClasses } from "@/components/ui/button";
import { getCars } from "@/features/cars/service";

function InventorySkeleton() {
  return (
    <div id="inventory" className="scroll-mt-24">
      <div className="h-8 w-48 animate-pulse rounded-full bg-surface-muted" />
      <div className="mt-6 h-20 animate-pulse rounded-3xl bg-surface-muted" />
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-96 animate-pulse rounded-3xl bg-surface-muted"
          />
        ))}
      </div>
    </div>
  );
}

async function InventorySection() {
  const cars = await getCars();
  return <CarBrowser cars={cars} />;
}

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Transparent pricing",
    body: "Every listing shows the real price. No surprise fees, no games at the desk.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspected & certified",
    body: "A 42-point mechanical and history check backs every certified vehicle we sell.",
  },
  {
    icon: Smartphone,
    title: "Reserve from your phone",
    body: "Send an order request in minutes. A specialist confirms everything with you.",
  },
];

export default function Home() {
  return (
    <div className="pb-8">
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(217,243,106,0.35),transparent_55%)]"
        />
        <div className="container-page grid items-center gap-12 pb-14 pt-12 md:grid-cols-[1.05fr_1fr] md:gap-14 md:pb-20 md:pt-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <Sparkles className="size-3.5 text-brand" />
              Portland&apos;s modern dealership
            </div>

            <h1 className="mt-6 text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl">
              Find the car{" "}
              <span className="font-display font-normal italic text-brand">
                that moves
              </span>{" "}
              you.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Hand-picked new and pre-owned vehicles, honest pricing, and a
              buying experience designed for your phone. Find it, compare it,
              reserve it.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#inventory"
                className={buttonClasses("primary", "lg", "group")}
              >
                Browse inventory
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="#why-us" className={buttonClasses("secondary", "lg")}>
                Why Meridian
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                ["150+", "Cars in stock"],
                ["4.8/5", "Customer rating"],
                ["7-day", "Return window"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-xl font-semibold tracking-tight md:text-2xl">
                    {value}
                  </dd>
                  <dd className="mt-1 text-xs text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface-muted sm:aspect-[5/6]">
              <Image
                src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=85"
                alt="A silver sports car parked on an open road"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-background/92 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      Featured this week
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      2024 Porsche 911 Carrera S
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                    <BadgeCheck className="size-3.5" />
                    Certified
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-6 hidden rounded-2xl border border-border bg-surface px-4 py-3 shadow-sm sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Starting at
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight">
                $26,400
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page mt-4">
        <Suspense fallback={<InventorySkeleton />}>
          <InventorySection />
        </Suspense>
      </div>

      <section id="why-us" className="container-page mt-24 scroll-mt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Why Meridian
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            A calmer way to buy a car.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            No haggling, no pressure. Just clear information and a team that
            respects your time.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-3xl border border-border bg-surface p-6"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-brand/10 text-brand">
                <point.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
