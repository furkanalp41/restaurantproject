"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitReservation } from "@/app/reservations/actions";
import {
  reservationSchema,
  type ReservationInput,
} from "@/lib/reservation-schema";
import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Check, ChevronRight, ChevronLeft } from "lucide-react";

const STEPS = ["Party", "Date", "Time", "Details", "Review"] as const;
type StepId = (typeof STEPS)[number];

const TIMES = ["19:30"] as const;

function nextSeven() {
  const days: { iso: string; label: string }[] = [];
  for (let i = 7; i < 35; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const day = d.getDay();
    // Wed–Sat = 3..6
    if (day < 3 || day > 6) continue;
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    });
    days.push({ iso, label });
    if (days.length >= 8) break;
  }
  return days;
}

export function ReservationForm() {
  const [step, setStep] = useState<StepId>("Party");
  const [pending, startTransition] = useTransition();
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    data: ReservationInput;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const dates = nextSeven();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    mode: "onTouched",
    defaultValues: {
      partySize: 2,
      date: "",
      time: TIMES[0],
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      notes: "",
    },
  });

  const values = watch();
  const stepIndex = STEPS.indexOf(step);

  async function goNext() {
    const fieldsByStep: Record<StepId, (keyof ReservationInput)[]> = {
      Party: ["partySize"],
      Date: ["date"],
      Time: ["time"],
      Details: ["firstName", "lastName", "email", "phone"],
      Review: [],
    };
    const ok = await trigger(fieldsByStep[step]);
    if (!ok) return;
    const idx = STEPS.indexOf(step);
    if (idx < STEPS.length - 1) setStep(STEPS[idx + 1]);
  }
  function goBack() {
    const idx = STEPS.indexOf(step);
    if (idx > 0) setStep(STEPS[idx - 1]);
  }

  function onSubmit(data: ReservationInput) {
    setServerError(null);
    startTransition(async () => {
      const res = await submitReservation(data);
      if (res.ok) {
        setConfirmation({ reference: res.reference, data: res.data });
      } else {
        setServerError(res.error);
      }
    });
  }

  if (confirmation) return <Confirmation {...confirmation} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid w-full gap-12">
      {/* Stepper */}
      <ol className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.32em]">
        {STEPS.map((s, i) => {
          const active = i === stepIndex;
          const done = i < stepIndex;
          return (
            <li
              key={s}
              className={cn(
                "flex items-center gap-3",
                active && "text-bone",
                done && "text-gold",
                !active && !done && "text-bone/40"
              )}
            >
              <span className="font-display text-base normal-case tracking-normal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{s}</span>
              {i < STEPS.length - 1 && (
                <span className="ml-2 h-px w-6 bg-current opacity-40" />
              )}
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-[280px]"
        >
          {step === "Party" && (
            <Field label="How many will join you?">
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setValue("partySize", n)}
                    className={cn(
                      "flex h-16 min-w-16 items-center justify-center border px-5 font-display text-2xl tracking-[-0.02em] transition-all",
                      values.partySize === n
                        ? "border-bone bg-bone text-ink"
                        : "border-bone/15 text-bone hover:border-bone/40"
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <FieldError message={errors.partySize?.message} />
            </Field>
          )}

          {step === "Date" && (
            <Field label="Which evening?">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {dates.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setValue("date", d.iso)}
                    className={cn(
                      "flex flex-col items-start gap-1 border px-5 py-4 text-left transition-all",
                      values.date === d.iso
                        ? "border-bone bg-bone text-ink"
                        : "border-bone/15 text-bone hover:border-bone/40"
                    )}
                  >
                    <span className="text-[10px] uppercase tracking-[0.32em] opacity-70">
                      Evening
                    </span>
                    <span className="font-display text-2xl tracking-[-0.02em]">
                      {d.label}
                    </span>
                  </button>
                ))}
              </div>
              <FieldError message={errors.date?.message} />
              <input type="hidden" {...register("date")} />
            </Field>
          )}

          {step === "Time" && (
            <Field label="Service begins at half past seven.">
              <div className="flex gap-3">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setValue("time", t)}
                    className={cn(
                      "border px-8 py-5 font-display text-3xl tracking-[-0.02em] transition-all",
                      values.time === t
                        ? "border-bone bg-bone text-ink"
                        : "border-bone/15 text-bone hover:border-bone/40"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <p className="mt-6 max-w-md font-italic text-lg text-bone/70">
                There is one seating each evening. Service lasts approximately
                two and a half hours.
              </p>
              <input type="hidden" {...register("time")} />
            </Field>
          )}

          {step === "Details" && (
            <Field label="A few details for the reservation.">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <Input
                  label="First name"
                  {...register("firstName")}
                  error={errors.firstName?.message}
                />
                <Input
                  label="Last name"
                  {...register("lastName")}
                  error={errors.lastName?.message}
                />
                <Input
                  label="Email"
                  type="email"
                  {...register("email")}
                  error={errors.email?.message}
                />
                <Input
                  label="Telephone"
                  type="tel"
                  {...register("phone")}
                  error={errors.phone?.message}
                />
                <div className="sm:col-span-2">
                  <Input
                    label="Anything we should know? (allergies, occasion, dietary considerations)"
                    {...register("notes")}
                    error={errors.notes?.message}
                  />
                </div>
              </div>
            </Field>
          )}

          {step === "Review" && (
            <Field label="A final read.">
              <dl className="grid grid-cols-1 gap-x-12 gap-y-6 border-y border-bone/10 py-8 sm:grid-cols-2">
                <Row k="Party" v={`${values.partySize} guest${values.partySize > 1 ? "s" : ""}`} />
                <Row k="Date" v={values.date || "—"} />
                <Row k="Time" v={values.time || "—"} />
                <Row k="Name" v={`${values.firstName} ${values.lastName}`} />
                <Row k="Email" v={values.email || "—"} />
                <Row k="Telephone" v={values.phone || "—"} />
                {values.notes ? (
                  <div className="sm:col-span-2">
                    <Row k="Notes" v={values.notes} />
                  </div>
                ) : null}
              </dl>
              {serverError && (
                <p className="mt-6 text-sm text-oxblood">{serverError}</p>
              )}
            </Field>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Footer controls */}
      <div className="flex items-center justify-between border-t border-bone/10 pt-8">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIndex === 0}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-bone/70 transition-colors disabled:opacity-30 hover:text-bone"
        >
          <ChevronLeft size={14} />
          Back
        </button>

        {step !== "Review" ? (
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-3 border border-bone bg-bone px-8 py-4 text-[11px] uppercase tracking-[0.32em] text-ink transition-transform hover:-translate-y-0.5"
          >
            Continue
            <ChevronRight size={14} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-3 border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.32em] text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            {pending ? "Confirming…" : "Confirm reservation"}
            <ChevronRight size={14} />
          </button>
        )}
      </div>
    </form>
  );
}

/* ─────────── helpers ─────────── */

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-8">
      <h2 className="max-w-2xl font-display text-3xl leading-tight tracking-[-0.02em] text-bone sm:text-4xl">
        {label}
      </h2>
      <div>{children}</div>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-3 text-xs uppercase tracking-[0.28em] text-oxblood">{message}</p>;
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.32em] text-bone/40">
        {k}
      </dt>
      <dd className="mt-2 font-display text-xl tracking-[-0.01em] text-bone">
        {v}
      </dd>
    </div>
  );
}

const Input = function Input({
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
} & { name?: string }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.32em] text-bone/50">
        {label}
      </span>
      <input
        {...props}
        className={cn(
          "mt-2 block w-full border-b bg-transparent py-3 font-display text-xl text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-gold",
          error ? "border-oxblood" : "border-bone/20"
        )}
      />
      {error && (
        <span className="mt-2 block text-xs uppercase tracking-[0.28em] text-oxblood">
          {error}
        </span>
      )}
    </label>
  );
};

function Confirmation({
  reference,
  data,
}: {
  reference: string;
  data: ReservationInput;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-12"
    >
      <div className="flex h-16 w-16 items-center justify-center border border-gold text-gold">
        <Check size={28} />
      </div>
      <div>
        <p className="eyebrow">Reservation held</p>
        <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em] text-bone">
          We have your seat.
        </h2>
        <p className="mt-6 max-w-xl font-italic text-xl leading-snug text-bone/80">
          A confirmation has been sent to {data.email}. We will reach out by
          telephone within forty-eight hours to confirm dietary considerations
          and finalise the reservation.
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-x-12 gap-y-6 border-y border-bone/10 py-10 sm:grid-cols-4">
        <Row k="Reference" v={reference} />
        <Row k="Party" v={`${data.partySize}`} />
        <Row k="Date" v={data.date} />
        <Row k="Time" v={data.time} />
      </dl>
      <p className="text-[11px] uppercase tracking-[0.32em] text-bone/40">
        À très bientôt.
      </p>
      <div>
        <MagneticButton href="/">Return home</MagneticButton>
      </div>
    </motion.div>
  );
}
