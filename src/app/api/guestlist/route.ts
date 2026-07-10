import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { escapeHtml, sendConciergeNotification } from "@/lib/email";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";

const guestlistSchema = z.object({
  email: z.email({ error: "Enter a valid email address." }),
});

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

  const parsed = guestlistSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  await sendConciergeNotification({
    subject: "New Atlas guestlist signup",
    html: `<p>New guestlist signup: <strong>${escapeHtml(parsed.data.email)}</strong></p>`,
  });

  console.info("Guestlist signup received:", parsed.data.email);

  return NextResponse.json({ success: true, message: "Signup received." });
}
