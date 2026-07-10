import { z } from "zod";

export const reservationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your full name." })
    .max(80, { error: "Name is too long." }),
  email: z.email({ error: "Enter a valid email address." }),
  phone: z
    .string()
    .trim()
    .min(8, { error: "Enter a valid phone number." })
    .max(20, { error: "Phone number is too long." })
    .regex(/^[0-9+()\s-]+$/, { error: "Phone number contains invalid characters." }),
  date: z
    .string()
    .min(1, { error: "Select a reservation date." })
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      error: "Select a valid date.",
    })
    .refine(
      (value) => {
        const selected = new Date(`${value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selected.getTime() >= today.getTime();
      },
      { error: "Reservation date cannot be in the past." },
    ),
  time: z.string().min(1, { error: "Select an arrival time." }),
  guests: z.coerce
    .number({ error: "Enter the number of guests." })
    .int({ error: "Guests must be a whole number." })
    .min(1, { error: "At least 1 guest is required." })
    .max(40, { error: "Maximum 40 guests per reservation. Contact us directly for larger groups." }),
  bottleRequest: z
    .string()
    .trim()
    .max(500, { error: "Keep special requests under 500 characters." })
    .default(""),
});

export type ReservationInput = z.infer<typeof reservationSchema>;

export function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }

  return fieldErrors;
}
