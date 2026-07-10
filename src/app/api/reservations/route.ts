import { NextRequest, NextResponse } from "next/server";

import { escapeHtml, sendConciergeNotification } from "@/lib/email";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";
import { reservationSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit(getClientIdentifier(request));

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil((rateLimit.resetAt - Date.now()) / 1000).toString(),
        },
      },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const rawPayload = (payload ?? {}) as Record<string, unknown>;

  if (typeof rawPayload.company === "string" && rawPayload.company.trim().length > 0) {
    return NextResponse.json({ success: true, message: "Reservation request received." });
  }

  const parsed = reservationSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  const reservation = parsed.data;

  await sendConciergeNotification({
    subject: `New VIP reservation request — ${reservation.name}`,
    replyTo: reservation.email,
    html: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <h2>New VIP Reservation Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(reservation.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(reservation.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(reservation.phone)}</p>
        <p><strong>Date:</strong> ${escapeHtml(reservation.date)}</p>
        <p><strong>Time:</strong> ${escapeHtml(reservation.time)}</p>
        <p><strong>Guests:</strong> ${reservation.guests}</p>
        <p><strong>Special Bottle Request:</strong> ${escapeHtml(reservation.bottleRequest || "—")}</p>
      </div>
    `,
  });

  console.info("Reservation received:", {
    name: reservation.name,
    date: reservation.date,
    time: reservation.time,
    guests: reservation.guests,
  });

  return NextResponse.json({ success: true, message: "Reservation request received." });
}
