import { getCarRepository } from "./repository";
import { carIdSchema, type Car } from "./schema";

export async function getCars(): Promise<Car[]> {
  return getCarRepository().list();
}

export async function getCarById(id: string): Promise<Car | null> {
  if (!carIdSchema.safeParse(id).success) {
    return null;
  }

  return getCarRepository().findById(id);
}

export function getCarDisplayName(car: Pick<Car, "year" | "make" | "model">) {
  return `${car.year} ${car.make} ${car.model}`;
}

export function isCarAvailable(car: Pick<Car, "quantity">) {
  return car.quantity > 0;
}
