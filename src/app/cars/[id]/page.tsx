import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Boxes,
  CalendarDays,
  CarFront,
  Check,
  Fuel,
  Gauge,
  Palette,
  Settings2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { OrderForm } from "@/components/orders/order-form";
import { getCarById } from "@/features/cars/service";
import { formatCurrency, formatMileage } from "@/lib/utils";

const conditionLabels = {
  new: "New",
  certified: "Certified pre-owned",
  used: "Pre-owned",
} as const;

function DetailSkeleton() {
  return (
    <div className="container-page py-10">
      <div className="h-4 w-32 animate-pulse rounded-full bg-surface-muted" />
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <div className="aspect-[16/10] animate-pulse rounded-[2rem] bg-surface-muted" />
          <div className="h-10 w-2/3 animate-pulse rounded-full bg-surface-muted" />
          <div className="h-32 animate-pulse rounded-2xl bg-surface-muted" />
        </div>
        <div className="h-[34rem] animate-pulse rounded-3xl bg-surface-muted" />
      </div>
    </div>
  );
}

async function CarDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = await getCarById(id);

  if (!car) {
    notFound();
  }

  const specs = [
    { label: "Year", value: String(car.year), icon: CalendarDays },
    { label: "Mileage", value: formatMileage(car.mileage), icon: Gauge },
    { label: "Transmission", value: car.transmission, icon: Settings2 },
    { label: "Fuel", value: car.fuelType, icon: Fuel },
    { label: "Drivetrain", value: car.drivetrain, icon: CarFront },
    { label: "Body", value: car.bodyType, icon: Boxes },
    { label: "Exterior", value: car.exteriorColor, icon: Palette },
    { label: "In stock", value: `${car.quantity} available`, icon: BadgeCheck },
  ];

  return (
    <div className="container-page py-8 md:py-12">
      <Link
        href="/#inventory"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to inventory
      </Link>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-border bg-surface-muted">
            <Image
              src={car.images[0]}
              alt={`${car.year} ${car.make} ${car.model}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <Badge
                tone={car.condition === "new" ? "brand" : "accent"}
                className="shadow-sm"
              >
                {conditionLabels[car.condition]}
              </Badge>
              <Badge tone="neutral" className="shadow-sm">
                {car.quantity > 0 ? `${car.quantity} in stock` : "Sold out"}
              </Badge>
            </div>
          </div>

          {car.images.length > 1 ? (
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {car.images.slice(1, 4).map((image) => (
                <div
                  key={image}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-muted"
                >
                  <Image
                    src={image}
                    alt={`${car.make} ${car.model} detail`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {car.make}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                {car.model}
              </h1>
              <p className="mt-2 text-sm text-muted">
                {car.year} · {formatMileage(car.mileage)} · {car.exteriorColor}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-3xl font-semibold tracking-tight">
                {formatCurrency(car.price)}
              </p>
              <p className="mt-1 text-xs text-muted">
                Excludes tax, title & registration
              </p>
            </div>
          </div>

          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Specifications
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-border bg-surface p-4"
                >
                  <spec.icon className="size-4 text-brand" />
                  <dt className="mt-3 text-[11px] uppercase tracking-wide text-muted">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              About this vehicle
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{car.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold tracking-tight">
              Highlights
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {car.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-2xl bg-surface px-4 py-3 text-sm"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24">
          <OrderForm car={car} />
        </aside>
      </div>
    </div>
  );
}

export default function CarPage({ params }: PageProps<"/cars/[id]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <CarDetail params={params} />
    </Suspense>
  );
}
