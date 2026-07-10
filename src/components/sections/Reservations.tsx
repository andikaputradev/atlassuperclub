"use client";

import { useEffect, useState, type FormEvent } from "react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RESERVATION_TIME_SLOTS } from "@/lib/data";
import { extractFieldErrors, reservationSchema } from "@/lib/validation";

interface ReservationFormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  bottleRequest: string;
  company: string;
}

const INITIAL_STATE: ReservationFormState = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  bottleRequest: "",
  company: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Reservations() {
  const [formState, setFormState] = useState<ReservationFormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0] ?? "");
  }, []);

  const updateField = <Field extends keyof ReservationFormState>(
    field: Field,
    value: ReservationFormState[Field],
  ) => {
    setFormState((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = reservationSchema.safeParse(formState);

    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      setStatus("error");
      setStatusMessage("Please review the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setStatusMessage(null);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, company: formState.company }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setStatusMessage(
        "Your reservation request has been received. Our concierge team will confirm within 24 hours.",
      );
      setFormState(INITIAL_STATE);
    } catch {
      setStatus("error");
      setStatusMessage("Something went wrong while sending your request. Please try again.");
    }
  };

  const inputClassName =
    "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-smoke/50 transition-colors focus:border-gold focus:outline-none";
  const labelClassName = "text-xs font-light uppercase tracking-[0.25em] text-smoke";

  return (
    <section id="reservations" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,163,95,0.16)_0%,transparent_70%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">Reservations</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Reserve Your Table</h2>
          <p className="mt-4 text-base font-light leading-relaxed text-smoke">
            Share your details and our concierge team will confirm availability and finalize your
            bottle service selection.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mx-auto mt-14 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(217,163,95,0.1)] backdrop-blur-md sm:p-10"
          >
            <div
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
            >
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formState.company}
                onChange={(event) => updateField("company", event.target.value)}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClassName}>
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={formState.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  className={`${inputClassName} mt-2`}
                />
                {fieldErrors.name ? (
                  <p id="name-error" className="mt-2 text-xs text-red-400">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className={labelClassName}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={formState.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  className={`${inputClassName} mt-2`}
                />
                {fieldErrors.email ? (
                  <p id="email-error" className="mt-2 text-xs text-red-400">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="phone" className={labelClassName}>
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formState.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                  className={`${inputClassName} mt-2`}
                />
                {fieldErrors.phone ? (
                  <p id="phone-error" className="mt-2 text-xs text-red-400">
                    {fieldErrors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="guests" className={labelClassName}>
                  Guests
                </label>
                <input
                  id="guests"
                  type="number"
                  min={1}
                  max={40}
                  value={formState.guests}
                  onChange={(event) => updateField("guests", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.guests)}
                  aria-describedby={fieldErrors.guests ? "guests-error" : undefined}
                  className={`${inputClassName} mt-2`}
                />
                {fieldErrors.guests ? (
                  <p id="guests-error" className="mt-2 text-xs text-red-400">
                    {fieldErrors.guests}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="date" className={labelClassName}>
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  min={minDate || undefined}
                  value={formState.date}
                  onChange={(event) => updateField("date", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.date)}
                  aria-describedby={fieldErrors.date ? "date-error" : undefined}
                  className={`${inputClassName} mt-2`}
                />
                {fieldErrors.date ? (
                  <p id="date-error" className="mt-2 text-xs text-red-400">
                    {fieldErrors.date}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="time" className={labelClassName}>
                  Time
                </label>
                <select
                  id="time"
                  value={formState.time}
                  onChange={(event) => updateField("time", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.time)}
                  aria-describedby={fieldErrors.time ? "time-error" : undefined}
                  className={`${inputClassName} mt-2 bg-[#121212]`}
                >
                  <option value="" disabled className="bg-[#121212]">
                    Select arrival time
                  </option>
                  {RESERVATION_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#121212]">
                      {slot}
                    </option>
                  ))}
                </select>
                {fieldErrors.time ? (
                  <p id="time-error" className="mt-2 text-xs text-red-400">
                    {fieldErrors.time}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="bottleRequest" className={labelClassName}>
                Special Bottle Requests
              </label>
              <textarea
                id="bottleRequest"
                rows={4}
                value={formState.bottleRequest}
                onChange={(event) => updateField("bottleRequest", event.target.value)}
                aria-invalid={Boolean(fieldErrors.bottleRequest)}
                aria-describedby={fieldErrors.bottleRequest ? "bottleRequest-error" : undefined}
                placeholder="Let us know your preferred champagne, spirits, or celebration details."
                className={`${inputClassName} mt-2 resize-none`}
              />
              {fieldErrors.bottleRequest ? (
                <p id="bottleRequest-error" className="mt-2 text-xs text-red-400">
                  {fieldErrors.bottleRequest}
                </p>
              ) : null}
            </div>

            {statusMessage ? (
              <p
                role="status"
                className={`mt-6 text-sm ${status === "success" ? "text-emerald-400" : "text-red-400"}`}
              >
                {statusMessage}
              </p>
            ) : null}

            <button
              type="submit"
              data-cursor-hover
              disabled={status === "submitting"}
              className="mt-8 w-full rounded-full border border-gold bg-gold px-7 py-4 text-sm font-medium text-void transition-colors duration-300 hover:bg-transparent hover:text-gold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? "Sending..." : "Request Reservation"}
            </button>
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
