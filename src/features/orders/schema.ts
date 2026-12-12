import { z } from "zod";
import { carIdSchema } from "@/features/cars/schema";

export const orderStatusSchema = z.enum([
  "pending",
  "confirmed",
  "fulfilled",
  "cancelled",
]);

export type OrderStatus = z.infer<typeof orderStatusSchema>;

export const orderInputSchema = z.object({
  carId: carIdSchema,
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9()\-\s]{7,20}$/,
      "Please enter a valid phone number (7–20 digits).",
    ),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Order at least one vehicle.")
    .max(5, "Contact us for orders above 5 vehicles."),
  notes: z
    .string()
    .trim()
    .max(500, "Notes must be 500 characters or fewer.")
    .default(""),
});

export type OrderInput = z.infer<typeof orderInputSchema>;

export const orderSchema = orderInputSchema.extend({
  id: z.uuid(),
  status: orderStatusSchema,
  createdAt: z.string(),
});

export type Order = z.infer<typeof orderSchema>;
