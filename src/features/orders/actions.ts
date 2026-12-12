"use server";

import { revalidatePath } from "next/cache";
import { getCarById } from "@/features/cars/service";
import { getOrderRepository } from "./repository";
import { orderInputSchema } from "./schema";

export type OrderFormState = {
  status: "idle" | "error" | "success";
  message: string | null;
  fieldErrors?: Record<string, string[]>;
  reference?: string;
};

function collectFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message];
  }

  return fieldErrors;
}

export async function submitOrder(
  _previousState: OrderFormState,
  formData: FormData,
): Promise<OrderFormState> {
  const parsed = orderInputSchema.safeParse({
    carId: formData.get("carId"),
    customerName: formData.get("customerName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    quantity: formData.get("quantity"),
    notes: formData.get("notes") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
    };
  }

  const car = await getCarById(parsed.data.carId);

  if (!car) {
    return {
      status: "error",
      message: "This vehicle is no longer in our inventory.",
    };
  }

  if (car.quantity < 1) {
    return {
      status: "error",
      message: "This vehicle is currently sold out.",
    };
  }

  if (parsed.data.quantity > car.quantity) {
    return {
      status: "error",
      message: `Only ${car.quantity} available right now.`,
      fieldErrors: {
        quantity: [`Only ${car.quantity} available right now.`],
      },
    };
  }

  try {
    const order = await getOrderRepository().create(parsed.data);
    revalidatePath(`/cars/${car.id}`);

    return {
      status: "success",
      message: "Your order request has been received. Our team will be in touch shortly.",
      reference: order.id.slice(0, 8).toUpperCase(),
    };
  } catch {
    return {
      status: "error",
      message: "We couldn't submit your order. Please try again in a moment.",
    };
  }
}
