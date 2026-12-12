import { getSupabaseServerClient } from "@/lib/supabase/server";
import { carSchema, type Car } from "./schema";
import { seedCars } from "./seed";

export interface CarRepository {
  list(): Promise<Car[]>;
  findById(id: string): Promise<Car | null>;
}

type CarRow = {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  condition: string;
  transmission: string;
  fuel_type: string;
  body_type: string;
  drivetrain: string;
  exterior_color: string;
  quantity: number;
  description: string;
  features: string[];
  images: string[];
};

function mapCarRow(row: CarRow): Car {
  const result = carSchema.safeParse({
    id: row.id,
    make: row.make,
    model: row.model,
    year: row.year,
    price: row.price,
    mileage: row.mileage,
    condition: row.condition,
    transmission: row.transmission,
    fuelType: row.fuel_type,
    bodyType: row.body_type,
    drivetrain: row.drivetrain,
    exteriorColor: row.exterior_color,
    quantity: row.quantity,
    description: row.description,
    features: row.features,
    images: row.images,
  });

  if (!result.success) {
    throw new Error(
      `Car ${row.id} does not match the expected structure: ${result.error.message}`,
    );
  }

  return result.data;
}

class MockCarRepository implements CarRepository {
  async list(): Promise<Car[]> {
    return seedCars.map((car) => ({ ...car }));
  }

  async findById(id: string): Promise<Car | null> {
    return seedCars.find((car) => car.id === id) ?? null;
  }
}

class SupabaseCarRepository implements CarRepository {
  private get client() {
    const client = getSupabaseServerClient();

    if (!client) {
      throw new Error("Supabase is not configured.");
    }

    return client;
  }

  async list(): Promise<Car[]> {
    const { data, error } = await this.client
      .from("cars")
      .select("*")
      .order("year", { ascending: false });

    if (error) {
      throw new Error(`Failed to load cars: ${error.message}`);
    }

    return (data ?? []).map((row) => mapCarRow(row as CarRow));
  }

  async findById(id: string): Promise<Car | null> {
    const { data, error } = await this.client
      .from("cars")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to load car ${id}: ${error.message}`);
    }

    return data ? mapCarRow(data as CarRow) : null;
  }
}

let repository: CarRepository | null = null;

export function getCarRepository(): CarRepository {
  if (!repository) {
    repository = getSupabaseServerClient()
      ? new SupabaseCarRepository()
      : new MockCarRepository();
  }

  return repository;
}
