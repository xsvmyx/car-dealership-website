"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  CheckCircle2,
  Clock3,
  Loader2,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import type { Car } from "@/features/cars/schema";
import { submitOrder, type OrderFormState } from "@/features/orders/actions";

const initialState: OrderFormState = { status: "idle", message: null };

function SubmitButton({ soldOut }: { soldOut: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending || soldOut}
      className="w-full"
    >
      {pending ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Sending request…
        </>
      ) : soldOut ? (
        "Currently sold out"
      ) : (
        "Send order request"
      )}
    </Button>
  );
}

export function OrderForm({ car }: { car: Car }) {
  const [state, formAction] = useActionState(submitOrder, initialState);
  const soldOut = car.quantity < 1;
  const errors = state.fieldErrors ?? {};
  const maxQuantity = Math.max(1, Math.min(5, car.quantity));

  if (state.status === "success") {
    return (
      <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-success/10 text-success">
          <CheckCircle2 className="size-6" />
        </div>
        <h2 className="mt-5 text-xl font-semibold tracking-tight">
          Request received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {state.message}
        </p>
        {state.reference ? (
          <p className="mt-5 rounded-2xl bg-surface-muted px-4 py-3 text-sm">
            Reference{" "}
            <span className="font-mono font-semibold">{state.reference}</span>
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href="/#inventory"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong"
          >
            <ArrowLeft className="size-4" />
            Back to inventory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Reserve this car
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            Send an order request
          </h2>
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        No payment is taken online. A specialist confirms availability, pricing,
        and delivery with you directly.
      </p>

      <form action={formAction} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="carId" value={car.id} />

        <Field
          label="Full name"
          htmlFor="customerName"
          error={errors.customerName?.[0]}
        >
          <Input
            id="customerName"
            name="customerName"
            autoComplete="name"
            placeholder="Jordan Rivera"
            required
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={
              errors.customerName ? "customerName-error" : undefined
            }
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email" htmlFor="email" error={errors.email?.[0]}>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </Field>

          <Field label="Phone" htmlFor="phone" error={errors.phone?.[0]}>
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="(503) 555-0142"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
          </Field>
        </div>

        <Field
          label="Quantity"
          htmlFor="quantity"
          hint={`${car.quantity} available`}
          error={errors.quantity?.[0]}
        >
          <select
            id="quantity"
            name="quantity"
            defaultValue="1"
            className="h-12 w-full rounded-2xl border border-border bg-surface px-4 text-sm outline-none transition-colors focus:border-brand"
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
          >
            {Array.from({ length: maxQuantity }, (_, index) => index + 1).map(
              (value) => (
                <option key={value} value={value}>
                  {value} {value === 1 ? "vehicle" : "vehicles"}
                </option>
              ),
            )}
          </select>
        </Field>

        <Field
          label="Notes"
          htmlFor="notes"
          hint="Optional"
          error={errors.notes?.[0]}
        >
          <Textarea
            id="notes"
            name="notes"
            placeholder="Trade-in details, financing questions, preferred pickup date…"
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? "notes-error" : undefined}
          />
        </Field>

        {state.status === "error" && state.message ? (
          <p
            role="alert"
            className="rounded-2xl bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            {state.message}
          </p>
        ) : null}

        <SubmitButton soldOut={soldOut} />

        <ul className="mt-1 flex flex-col gap-2 text-xs text-muted">
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-brand" />
            Your details are only used to process this request.
          </li>
          <li className="flex items-center gap-2">
            <Clock3 className="size-4 text-brand" />
            Most requests get a reply within one business day.
          </li>
        </ul>
      </form>
    </div>
  );
}
