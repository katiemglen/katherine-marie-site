"use client";

import { useState, FormEvent } from "react";

/**
 * Compact mid-page "Follow the Journey" email teaser for the Thailand 2027 page,
 * for visitors who don't scroll all the way to the bottom Follow bar.
 * Posts to the same /api/subscribe endpoint as the other sign-up forms.
 * Uses theme CSS variables so it looks right in dark and light mode.
 */
export default function ThailandFollowTeaser() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const first = firstName.trim();
    const last = lastName.trim();
    if (!first || !last) {
      setStatus("error");
      setMessage(!first && !last ? "Please enter your first and last name." : !first ? "Please enter your first name." : "Please enter your last name.");
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, first_name: first, last_name: last, company }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        setStatus("done");
        setMessage(data.message || "You're on the list! We'll email you when a new story is posted. 💌");
        setEmail("");
        setFirstName("");
        setLastName("");
      } else {
        setStatus("error");
        setMessage(data.message || "Sorry, we couldn't sign you up right now. Please try again in a bit.");
      }
    } catch {
      setStatus("error");
      setMessage("Sorry, we couldn't reach the site. Please check your connection and try again.");
    }
  }

  return (
    <section
      id="thailand-follow-teaser"
      aria-labelledby="thailand-follow-teaser-heading"
      className="max-w-4xl mx-auto px-5 md:px-6 pt-14 scroll-mt-24"
    >
      <div
        className="relative overflow-hidden rounded-3xl border px-5 py-6 md:px-10 md:py-8 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(var(--accent-rgb), 0.14) 0%, var(--card-bg) 45%, rgba(var(--accent-rgb), 0.08) 100%)",
          borderColor: "rgba(var(--accent-rgb), 0.38)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 10px 30px rgba(var(--accent-rgb), 0.08)",
        }}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase" style={{ color: "var(--accent)" }}>
          ✉️ Follow the Journey
        </p>
        <h2
          id="thailand-follow-teaser-heading"
          className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mt-2 leading-tight"
          style={{ color: "var(--heading-color)" }}
        >
          Want Thailand Updates as We Go?
        </h2>
        <p className="mt-2 mx-auto max-w-md text-sm md:text-base leading-relaxed" style={{ color: "var(--muted-text)" }}>
          Drop your email and we&apos;ll let you know as soon as new Thailand stories and photos go live.
        </p>

        <div className="mt-4 mx-auto max-w-md">
          {status === "done" ? (
            <p
              className="text-sm font-medium leading-relaxed py-2"
              style={{ color: "var(--accent)" }}
              role="status"
              aria-live="polite"
            >
              {message}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="w-full" noValidate>
              <div className="flex flex-row gap-2 items-stretch justify-center mb-2">
                <label className="sr-only" htmlFor="thailand-mid-follow-first">
                  First name
                </label>
                <input
                  id="thailand-mid-follow-first"
                  name="first_name"
                  type="text"
                  autoComplete="given-name"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  maxLength={80}
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-2xl border text-base outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    background: "var(--background)",
                    borderColor: "rgba(var(--accent-rgb), 0.35)",
                    color: "var(--foreground)",
                  }}
                />
                <label className="sr-only" htmlFor="thailand-mid-follow-last">
                  Last name
                </label>
                <input
                  id="thailand-mid-follow-last"
                  name="last_name"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  maxLength={80}
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-2xl border text-base outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    background: "var(--background)",
                    borderColor: "rgba(var(--accent-rgb), 0.35)",
                    color: "var(--foreground)",
                  }}
                />
              </div>
              <div className="flex flex-row gap-2 items-stretch justify-center">
                <label className="sr-only" htmlFor="thailand-mid-follow-email">
                  Your email address
                </label>
                <input
                  id="thailand-mid-follow-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-2xl border text-base outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    background: "var(--background)",
                    borderColor: "rgba(var(--accent-rgb), 0.35)",
                    color: "var(--foreground)",
                  }}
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
                  className="px-4 sm:px-6 py-2.5 rounded-2xl font-semibold transition-opacity hover:opacity-90 cursor-pointer disabled:opacity-70 whitespace-nowrap"
                  style={{ background: "var(--accent)", color: "#1a1208" }}
                >
                  {status === "sending" ? "Signing up…" : "Notify Me"}
                </button>
              </div>
              <p
                className={`mt-2 text-sm leading-relaxed ${status === "error" ? "" : "hidden"}`}
                style={{ color: "var(--accent-secondary)" }}
                role="status"
                aria-live="polite"
              >
                {status === "error" ? message : ""}
              </p>
            </form>
          )}
        </div>
        <p className="mt-1 text-[11px]" style={{ color: "var(--muted-text)" }}>
          Free to follow • Unsubscribe anytime
        </p>
      </div>
    </section>
  );
}
