import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_MAX = 80;

// Simple in-memory throttle per server instance (best effort, no database).
const hits = new Map<string, number[]>();
function throttled(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function sendWelcome(email: string, apiKey: string, from: string) {
  const site = "https://katherine-marie.com";
  const html = `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#3D405B">
  <div style="height:6px;background:linear-gradient(to right,#E07A5F,#81B29A);border-radius:6px"></div>
  <h1 style="font-weight:normal;margin-top:24px">Welcome aboard! 🛤️</h1>
  <p style="font-family:Arial,sans-serif;line-height:1.6">Thank you for following along. Whenever a new story from Thailand or our road trips is posted on
  <a href="${site}" style="color:#E07A5F">katherine-marie.com</a>, we'll send you a short email so you never miss a mile.</p>
  <p style="font-family:Arial,sans-serif;line-height:1.6">Thank you for being a part of our journey! Chad and I appreciate all of you. ❤️</p>
  <p style="font-family:Arial,sans-serif;line-height:1.6">Love and love,<br/>Katie and Chad</p>
  <p style="font-family:Arial,sans-serif;font-size:12px;color:#8a7d6b">You signed up at ${escapeHtml(site)}. If this wasn't you, just reply and we'll take you off the list.</p>
</div>`;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "You're following along on the road! 🛤️",
        html,
      }),
    });
  } catch {
    // Welcome email is best-effort; the subscription itself already succeeded.
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request", message: "Please enter your email address." }, { status: 400 });
  }

  const raw = (body as { email?: unknown; first_name?: unknown; last_name?: unknown; company?: unknown }) || {};
  // Honeypot field: bots fill it, people never see it.
  if (typeof raw.company === "string" && raw.company.trim() !== "") {
    return NextResponse.json({ ok: true, message: "You're on the list!" });
  }

  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "invalid_email", message: "Hmm, that email doesn't look quite right. Please check it and try again." },
      { status: 400 }
    );
  }

  // First and last name are required so Katie knows who each subscriber is.
  const firstName = typeof raw.first_name === "string" ? raw.first_name.trim() : "";
  const lastName = typeof raw.last_name === "string" ? raw.last_name.trim() : "";
  if (!firstName || !lastName || firstName.length > NAME_MAX || lastName.length > NAME_MAX) {
    return NextResponse.json(
      {
        ok: false,
        error: "invalid_name",
        message:
          !firstName && !lastName
            ? "Please enter your first and last name."
            : !firstName
              ? "Please enter your first name."
              : !lastName
                ? "Please enter your last name."
                : "Please use a shorter first and last name.",
      },
      { status: 400 }
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json(
      { ok: false, error: "too_many", message: "Too many tries. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || !audienceId) {
    return NextResponse.json(
      {
        ok: false,
        error: "not_configured",
        message: "Email alerts aren't switched on just yet. Tap “Save to Phone” or “Copy Site Link” to follow along for now!",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, first_name: firstName, last_name: lastName, unsubscribed: false }),
    });

    if (res.ok) {
      const from = process.env.RESEND_FROM_EMAIL;
      if (from) await sendWelcome(email, apiKey, from);
      return NextResponse.json({ ok: true, message: "You're on the list! We'll email you when a new story is posted. 💌" });
    }

    const err = (await res.json().catch(() => ({}))) as { message?: string; name?: string };
    const text = `${err.name || ""} ${err.message || ""}`.toLowerCase();
    if (res.status === 409 || text.includes("already exists") || text.includes("duplicate")) {
      return NextResponse.json({ ok: true, already: true, message: "You're already on the list. Thanks for following along! 💛" });
    }

    console.error("Resend contact error", res.status, err.name || "");
    return NextResponse.json(
      { ok: false, error: "provider_error", message: "Sorry, we couldn't sign you up right now. Please try again in a bit." },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "network_error", message: "Sorry, we couldn't sign you up right now. Please try again in a bit." },
      { status: 502 }
    );
  }
}
