import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gauge, Fuel, Settings2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Car } from "@/features/cars/schema";
import { formatCurrency, formatMileage } from "@/lib/utils";

const conditionLabels: Record<Car["condition"], string> = {
  new: "New",
  certified: "Certified",
  used: "Pre-owned",
};

const conditionTones: Record<Car["condition"], "brand" | "accent" | "neutral"> =
  {
    new: "brand",
    certified: "accent",
    used: "neutral",
  };

export function CarCard({ car }: { car: Car }) {
  const available = car.quantity > 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-shadow duration-300 hover:shadow-[0_18px_50px_-30px_rgba(20,20,22,0.45)]">
      <Link
        href={`/cars/${car.id}`}
        className="relative aspect-[4/3] overflow-hidden bg-surface-muted"
      >
        <Image
          src={car.images[0]}
          alt={`${car.year} ${car.make} ${car.model}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <Badge tone={conditionTones[car.condition]}>
            {conditionLabels[car.condition]}
          </Badge>
          <Badge tone={available ? "neutral" : "danger"}>
            {available
              ? `${car.quantity} in stock`
              : "Sold out"}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              {car.make}
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight">
              {car.model}
            </h3>
          </div>
          <p className="text-lg font-semibold tracking-tight">
            {formatCurrency(car.price)}
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
          <li className="inline-flex items-center gap-1.5">
            <Gauge className="size-3.5" />
            {car.mileage === 0 ? "0 mi" : formatMileage(car.mileage)}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Settings2 className="size-3.5" />
            {car.transmission}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Fuel className="size-3.5" />
            {car.fuelType}
          </li>
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs text-muted">
            {car.bodyType} · {car.drivetrain}
          </span>
          <Link
            href={`/cars/${car.id}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-strong"
          >
            View details
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
