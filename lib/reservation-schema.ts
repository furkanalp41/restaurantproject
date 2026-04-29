import { z } from "zod";

export const reservationSchema = z.object({
  partySize: z.number().int().min(1).max(8),
  date: z.string().min(1, "Choose a date"),
  time: z.string().min(1, "Choose a seating time"),
  firstName: z.string().min(1, "Required").max(80),
  lastName: z.string().min(1, "Required").max(80),
  email: z.string().email("A valid email"),
  phone: z.string().min(6, "A reachable telephone"),
  notes: z.string().max(600).optional().or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
