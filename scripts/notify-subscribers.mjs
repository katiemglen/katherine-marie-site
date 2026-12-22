#!/usr/bin/env node
// Send a "new story posted" email alert to blog subscribers (Resend Audience).
//
// Usage (after Katie says "go live" for the new post):
//   node scripts/notify-subscribers.mjs --slug thailand-arrival            # dry run: shows recipients count + email preview, sends nothing
//   node scripts/notify-subscribers.mjs --slug thailand-arrival --send     # actually sends
//
// Options:
//   --slug <post-slug>   required; post must exist in posts.json
//   --send               actually send (otherwise dry run)
//   --test <email>       send only to this one address (for a preview test), not the audience
//
// Credentials: RESEND_API_KEY, RESEND_AUDIENCE_ID, RESEND_FROM_EMAIL from the environment,
// or loaded from /home/box/.config/katherine-marie-resend.env if not already set.
// Never hardcode secrets here.

import { readFileSync, existsSync } from "fs";
import { join } from "path";

const ENV_FILE = "/home/box/.config/katherine-marie-resend.env";
const SITE = "https://katherine-marie.com";

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim().replace(/^export\s+/, "");
    let value = t.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (process.env[key] === undefined) process.env[key] = value;
  }
}
loadEnvFile(ENV_FILE);

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const slug = opt("--slug");
const send = args.includes("--send");
const testTo = opt("--test");

if (!slug) {
  console.error("Missing --slug <post-slug>");
  process.exit(1);
}

const posts = JSON.parse(readFileSync(join(process.cwd(), "posts.json"), "utf8"));
const post = posts.find((p) => p.slug === slug);
if (!post) {
  console.error(`No post with slug "${slug}" in posts.json`);
  process.exit(1);
}

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (html) => String(html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const excerpt = strip(post.excerpt) || strip(post.content).slice(0, 220) + "…";
const url = `${SITE}/posts/${post.slug}`;
const image = post.images?.[0] ? (post.images[0].startsWith("http") ? post.images[0] : `${process.env.NEXT_PUBLIC_R2_URL || SITE}${post.images[0]}`) : "";

const subject = `New story: ${post.title} 🛤️`;
const html = `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#3D405B">
  <div style="height:6px;background:linear-gradient(to right,#E07A5F,#81B29A);border-radius:6px"></div>
  <p style="font-family:Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#81B29A;margin-top:24px">New story on Katherine Marie — Adventure Memories</p>
  <h1 style="font-weight:normal;margin:8px 0 16px">${esc(post.title)}</h1>
  ${image ? `<a href="${url}"><img src="${esc(image)}" alt="${esc(post.title)}" style="width:100%;border-radius:16px;display:block;margin-bottom:16px"/></a>` : ""}
  <p style="font-family:Arial,sans-serif;line-height:1.6">${esc(excerpt)}</p>
  <p style="margin:28px 0"><a href="${url}" style="display:inline-block;padding:14px 28px;border-radius:16px;background:#E07A5F;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold">Read the story →</a></p>
  <p style="font-family:Arial,sans-serif;line-height:1.6">See you on the road,<br/>Katie</p>
  <hr style="border:none;border-top:1px solid #eee;margin:24px 0"/>
  <p style="font-family:Arial,sans-serif;font-size:12px;color:#8a7d6b">You're getting this because you asked for new-story emails at <a href="${SITE}" style="color:#8a7d6b">katherine-marie.com</a>. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#8a7d6b">Unsubscribe</a></p>
</div>`;

async function api(path, options = {}) {
  const res = await fetch("https://api.resend.com" + path, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

async function main() {
  console.log(`Post: ${post.title} (${url})`);
  console.log(`Subject: ${subject}`);

  const missing = ["RESEND_API_KEY", "RESEND_FROM_EMAIL", ...(testTo ? [] : ["RESEND_AUDIENCE_ID"])].filter((k) => !process.env[k]);
  if (missing.length) {
    console.log(`Email alerts are not configured yet. Missing: ${missing.join(", ")}`);
    console.log("Dry run only — nothing sent.");
    if (send) process.exit(1);
    return;
  }

  let recipients = [];
  if (testTo) {
    recipients = [testTo];
  } else {
    const r = await api(`/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`);
    if (!r.ok) {
      console.error(`Could not read subscribers (HTTP ${r.status}${r.data?.name ? ", " + r.data.name : ""}).`);
      process.exit(1);
    }
    recipients = (r.data.data || []).filter((c) => !c.unsubscribed).map((c) => c.email);
  }
  console.log(`Recipients: ${recipients.length}${testTo ? " (test address only)" : ""}`);

  if (!send) {
    console.log("Dry run — nothing sent. Re-run with --send after Katie says \"go live\".");
    return;
  }

  let sent = 0, failed = 0;
  for (const to of recipients) {
    const r = await api("/emails", {
      method: "POST",
      body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL, to: [to], subject, html }),
    });
    if (r.ok) sent++;
    else {
      failed++;
      console.error(`Failed for one recipient (HTTP ${r.status}${r.data?.name ? ", " + r.data.name : ""})`);
    }
    await new Promise((res) => setTimeout(res, 600)); // stay under Resend's rate limit
  }
  console.log(`Done. Sent: ${sent}, Failed: ${failed}`);
}

await main();
