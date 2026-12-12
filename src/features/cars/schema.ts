import { z } from "zod";

export const carIdSchema = z.uuid();

export const carConditionSchema = z.enum(["new", "certified", "used"]);

export const transmissionSchema = z.enum([
  "Automatic",
  "Manual",
  "Dual-Clutch",
  "CVT",
]);

export const fuelTypeSchema = z.enum([
  "Gasoline",
  "Diesel",
  "Hybrid",
  "Plug-in Hybrid",
  "Electric",
]);

export const bodyTypeSchema = z.enum([
  "Sedan",
  "SUV",
  "Coupe",
  "Convertible",
  "Hatchback",
  "Truck",
  "Wagon",
]);

export const carSchema = z.object({
  id: carIdSchema,
  make: z.string().trim().min(1).max(40),
  model: z.string().trim().min(1).max(60),
  year: z.number().int().min(1950).max(2100),
  price: z.number().int().nonnegative(),
  mileage: z.number().int().nonnegative(),
  condition: carConditionSchema,
  transmission: transmissionSchema,
  fuelType: fuelTypeSchema,
  bodyType: bodyTypeSchema,
  drivetrain: z.string().trim().min(1).max(30),
  exteriorColor: z.string().trim().min(1).max(30),
  quantity: z.number().int().nonnegative(),
  description: z.string().trim().min(1).max(2000),
  features: z.array(z.string().trim().min(1).max(80)).min(1),
  images: z.array(z.url()).min(1),
});

export type Car = z.infer<typeof carSchema>;
export type CarCondition = z.infer<typeof carConditionSchema>;
export type CarBodyType = z.infer<typeof bodyTypeSchema>;

export const carSortSchema = z.enum([
  "recommended",
  "price-asc",
  "price-desc",
  "year-desc",
  "mileage-asc",
]);

export type CarSort = z.infer<typeof carSortSchema>;

export const carFilterSchema = z.object({
  query: z.string().trim().max(80).default(""),
  bodyType: z.union([bodyTypeSchema, z.literal("all")]).default("all"),
  sort: carSortSchema.default("recommended"),
});

export type CarFilter = z.infer<typeof carFilterSchema>;
