"use client";

import { useState, FormEvent } from "react";

type Variant = "light" | "glass";

/**
 * Friendly email signup used by the welcome popup, the Follow the Journey bar,
 * and the home page follow section. Posts to /api/subscribe.
 */
export default function EmailSignup({ variant = "light" }: { variant?: Variant }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        setStatus("done");
        setMessage(data.message || "You're on the list! We'll email you when a new story is posted. 💌");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message || "Sorry, we couldn't sign you up right now. Please try again in a bit.");
      }
    } catch {
      setStatus("error");
      setMessage("Sorry, we couldn't reach the site. Please check your connection and try again.");
    }
  }

  const glass = variant === "glass";

  if (status === "done") {
    return (
      <p
        className={`text-sm font-medium leading-relaxed ${glass ? "text-white" : "text-[#81B29A]"}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch justify-center">
        <label className="sr-only" htmlFor={`email-signup-${variant}`}>
          Your email address
        </label>
        <input
          id={`email-signup-${variant}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={
            glass
              ? "flex-1 min-w-0 px-5 py-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 text-white placeholder:text-white/60 outline-none focus:border-white/60"
              : "flex-1 min-w-0 px-5 py-3 rounded-2xl bg-white border-2 border-[#3D405B]/15 text-[#3D405B] placeholder:text-[#3D405B]/40 outline-none focus:border-[#E07A5F]/60"
          }
        />
        {/* Honeypot (hidden from people) */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={
            glass
              ? "px-6 py-3 rounded-2xl bg-white text-[#3D405B] font-semibold hover:bg-white/90 transition-colors cursor-pointer disabled:opacity-70 whitespace-nowrap"
              : "px-6 py-3 rounded-2xl bg-gradient-to-r from-[#E07A5F] to-[#81B29A] text-white font-semibold hover:shadow-lg transition-shadow cursor-pointer disabled:opacity-70 whitespace-nowrap"
          }
        >
          {status === "sending" ? "Signing up…" : "Notify Me"}
        </button>
      </div>
      <p
        className={`mt-2 min-h-[1.25rem] text-sm leading-relaxed ${
          status === "error" ? (glass ? "text-white" : "text-[#E07A5F]") : "opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        {status === "error" ? message : ""}
      </p>
    </form>
  );
}
