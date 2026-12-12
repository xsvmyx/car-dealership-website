"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import {
  carFilterSchema,
  carSortSchema,
  type Car,
  type CarFilter,
} from "@/features/cars/schema";
import { cn } from "@/lib/utils";

const bodyTypes: Array<{ value: CarFilter["bodyType"]; label: string }> = [
  { value: "all", label: "All" },
  { value: "SUV", label: "SUV" },
  { value: "Sedan", label: "Sedan" },
  { value: "Coupe", label: "Coupe" },
  { value: "Convertible", label: "Convertible" },
  { value: "Truck", label: "Truck" },
  { value: "Wagon", label: "Wagon" },
  { value: "Hatchback", label: "Hatchback" },
];

const sortLabels: Record<CarFilter["sort"], string> = {
  recommended: "Recommended",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  "year-desc": "Newest first",
  "mileage-asc": "Lowest mileage",
};

function sortCars(cars: Car[], sort: CarFilter["sort"]) {
  const sorted = [...cars];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "year-desc":
      return sorted.sort((a, b) => b.year - a.year);
    case "mileage-asc":
      return sorted.sort((a, b) => a.mileage - b.mileage);
    default:
      return sorted;
  }
}

export function CarBrowser({ cars }: { cars: Car[] }) {
  const [query, setQuery] = useState("");
  const [bodyType, setBodyType] = useState<CarFilter["bodyType"]>("all");
  const [sort, setSort] = useState<CarFilter["sort"]>("recommended");

  const visibleCars = useMemo(() => {
    const parsed = carFilterSchema.safeParse({ query, bodyType, sort });
    const filter = parsed.success
      ? parsed.data
      : { query: "", bodyType: "all" as const, sort: "recommended" as const };

    const needle = filter.query.toLowerCase();

    const filtered = cars.filter((car) => {
      const matchesBody =
        filter.bodyType === "all" || car.bodyType === filter.bodyType;
      const haystack =
        `${car.year} ${car.make} ${car.model} ${car.bodyType} ${car.fuelType} ${car.exteriorColor}`.toLowerCase();
      return matchesBody && haystack.includes(needle);
    });

    return sortCars(filtered, filter.sort);
  }, [cars, query, bodyType, sort]);

  return (
    <section id="inventory" className="scroll-mt-24">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Inventory
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              Available now
            </h2>
          </div>
          <p className="text-sm text-muted" aria-live="polite">
            {visibleCars.length} of {cars.length} vehicles
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-4 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search inventory</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by make, model, or year"
              className="h-11 w-full rounded-2xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
            />
          </label>

          <div className="flex items-center gap-2 md:shrink-0">
            <SlidersHorizontal className="size-4 text-muted" aria-hidden="true" />
            <label htmlFor="sort" className="sr-only">
              Sort vehicles
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) =>
                setSort(carSortSchema.parse(event.target.value))
              }
              className="h-11 rounded-2xl border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-brand"
            >
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {bodyTypes.map((option) => {
            const active = bodyType === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setBodyType(option.value)}
                aria-pressed={active}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
                  active
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-surface text-muted hover:border-foreground/25 hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {visibleCars.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">
            <h3 className="text-lg font-semibold">No vehicles match yet</h3>
            <p className="mt-2 text-sm text-muted">
              Try a different search term or body style.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setBodyType("all");
              }}
              className="mt-5 text-sm font-medium text-brand hover:text-brand-strong"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
