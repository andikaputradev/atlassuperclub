import { describe, expect, it } from "vitest";

import { extractFieldErrors, reservationSchema } from "@/lib/validation";

function getRelativeDateString(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split("T")[0] ?? "";
}

const validPayload = {
  name: "Alexandra Putri",
  email: "alexandra@example.com",
  phone: "+62 812 3456 7890",
  date: getRelativeDateString(7),
  time: "23:00",
  guests: 4,
  bottleRequest: "Two bottles of Dom Pérignon, please.",
};

describe("reservationSchema", () => {
  it("accepts a fully valid reservation payload", () => {
    const result = reservationSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("defaults bottleRequest to an empty string when omitted", () => {
    const { bottleRequest: _omitted, ...rest } = validPayload;
    const result = reservationSchema.safeParse(rest);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.bottleRequest).toBe("");
    }
  });

  it("coerces a guest count provided as a numeric string", () => {
    const result = reservationSchema.safeParse({ ...validPayload, guests: "6" });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.guests).toBe(6);
    }
  });

  it("rejects a name shorter than 2 characters", () => {
    const result = reservationSchema.safeParse({ ...validPayload, name: "A" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = reservationSchema.safeParse({ ...validPayload, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects a reservation date in the past", () => {
    const result = reservationSchema.safeParse({
      ...validPayload,
      date: getRelativeDateString(-3),
    });
    expect(result.success).toBe(false);
  });

  it("accepts today as a valid reservation date", () => {
    const result = reservationSchema.safeParse({ ...validPayload, date: getRelativeDateString(0) });
    expect(result.success).toBe(true);
  });

  it("rejects a guest count of zero", () => {
    const result = reservationSchema.safeParse({ ...validPayload, guests: 0 });
    expect(result.success).toBe(false);
  });

  it("rejects a guest count above the maximum of 40", () => {
    const result = reservationSchema.safeParse({ ...validPayload, guests: 41 });
    expect(result.success).toBe(false);
  });

  it("collects one readable error message per invalid field", () => {
    const result = reservationSchema.safeParse({ ...validPayload, name: "", email: "invalid" });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fieldErrors = extractFieldErrors(result.error);
      expect(fieldErrors.name).toBeTruthy();
      expect(fieldErrors.email).toBeTruthy();
    }
  });
});
