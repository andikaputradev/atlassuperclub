"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";

const guestlistEmailSchema = z.email({ error: "Enter a valid email address." });

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function GuestlistSignupForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = guestlistEmailSchema.safeParse(email);
    if (!parsed.success) {
      setStatus("error");
      setMessage(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setMessage(null);

    try {
      const response = await fetch("/api/guestlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setMessage("You're on the list. Watch your inbox for lineup announcements.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <label htmlFor="guestlist-email" className="sr-only">
        Email address
      </label>
      <input
        id="guestlist-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@email.com"
        className="w-full min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-smoke/50 focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        data-cursor-hover
        disabled={status === "submitting"}
        className="shrink-0 rounded-full border border-gold px-5 py-2.5 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-void disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Joining..." : "Join"}
      </button>
      {message ? (
        <p
          role="status"
          className={`basis-full text-xs ${status === "success" ? "text-emerald-400" : "text-red-400"}`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
