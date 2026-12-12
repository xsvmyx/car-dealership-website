import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { Order, OrderInput } from "./schema";

export interface OrderRepository {
  create(input: OrderInput): Promise<Order>;
  list(): Promise<Order[]>;
}

type OrderRow = {
  id: string;
  car_id: string;
  customer_name: string;
  email: string;
  phone: string;
  quantity: number;
  notes: string | null;
  status: string;
  created_at: string;
};

function mapOrderRow(row: OrderRow): Order {
  return {
    id: row.id,
    carId: row.car_id,
    customerName: row.customer_name,
    email: row.email,
    phone: row.phone,
    quantity: row.quantity,
    notes: row.notes ?? "",
    status: row.status as Order["status"],
    createdAt: row.created_at,
  };
}

const mockOrders: Order[] = [];

class MockOrderRepository implements OrderRepository {
  async create(input: OrderInput): Promise<Order> {
    const order: Order = {
      ...input,
      id: crypto.randomUUID(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    mockOrders.unshift(order);
    return order;
  }

  async list(): Promise<Order[]> {
    return [...mockOrders];
  }
}

class SupabaseOrderRepository implements OrderRepository {
  private get client() {
    const client = getSupabaseServerClient();

    if (!client) {
      throw new Error("Supabase is not configured.");
    }

    return client;
  }

  async create(input: OrderInput): Promise<Order> {
    const order: Order = {
      ...input,
      id: crypto.randomUUID(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    const { error } = await this.client.from("orders").insert({
      id: order.id,
      car_id: order.carId,
      customer_name: order.customerName,
      email: order.email,
      phone: order.phone,
      quantity: order.quantity,
      notes: order.notes,
      status: order.status,
      created_at: order.createdAt,
    });

    if (error) {
      throw new Error(`Failed to save order: ${error.message}`);
    }

    return order;
  }

  async list(): Promise<Order[]> {
    const { data, error } = await this.client
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(`Failed to load orders: ${error.message}`);
    }

    return (data ?? []).map((row) => mapOrderRow(row as OrderRow));
  }
}

let repository: OrderRepository | null = null;

export function getOrderRepository(): OrderRepository {
  if (!repository) {
    repository = getSupabaseServerClient()
      ? new SupabaseOrderRepository()
      : new MockOrderRepository();
  }

  return repository;
}
