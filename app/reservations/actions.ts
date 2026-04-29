"use server";

import {
  reservationSchema,
  type ReservationInput,
} from "@/lib/reservation-schema";

export type ReservationResult =
  | { ok: true; reference: string; data: ReservationInput }
  | { ok: false; error: string };

export async function submitReservation(
  input: unknown
): Promise<ReservationResult> {
  const parsed = reservationSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please review the highlighted fields." };
  }

  console.info("[reservation:received]", parsed.data);

  const reference = `AE-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  return { ok: true, reference, data: parsed.data };
}
