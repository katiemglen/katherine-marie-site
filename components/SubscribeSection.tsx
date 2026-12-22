"use client";

import { useState } from "react";
import EmailSignup from "./EmailSignup";

const SITE_URL = "https://katherine-marie.com";

async function copySiteLink(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(SITE_URL);
    return true;
  } catch {
    // Fallback for older phones/browsers without the clipboard API
    try {
      const ta = document.createElement("textarea");
      ta.value = SITE_URL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function SubscribeSection() {
  const [copied, setCopied] = useState(false);
  const [showTips, setShowTips] = useState(false);

  async function handleCopy() {
    if (await copySiteLink()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } else {
      setShowTips(true);
    }
  }

  return (
    <section className="px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto bg-white border border-[#E07A5F]/10 rounded-3xl p-10 md:p-14 shadow-xl text-center">
        {/* Badge */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#81B29A]/15 text-[#81B29A] text-xs font-semibold tracking-widest uppercase mb-6">
          New Posts = New Adventures
        </span>

        <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-[#3D405B] mb-4 leading-tight">
          Follow Every Mile Has a Story
        </h2>

        <p className="text-[#3D405B]/60 max-w-xl mx-auto mb-6 leading-relaxed">
          Get an email whenever a new story from Thailand &amp; our road trips is posted. Or save this site to your phone&apos;s home screen so you never miss a post.
        </p>

        {/* Email alerts */}
        <div className="mx-auto mb-5 max-w-md text-left">
          <EmailSignup variant="light" />
        </div>

        <p className="mb-6 text-sm font-semibold tracking-wide text-[#3D405B]/80 select-all break-all">
          katherine-marie.com
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-[#3D405B]/20 text-[#3D405B] font-semibold hover:border-[#E07A5F]/40 transition-colors cursor-pointer"
          >
            {copied ? "✓ Copied!" : "🔗 Copy Site Link"}
          </button>
          <button
            type="button"
            onClick={() => setShowTips((v) => !v)}
            aria-expanded={showTips}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-[#3D405B]/20 text-[#3D405B] font-semibold hover:border-[#E07A5F]/40 transition-colors cursor-pointer"
          >
            📱 Save to Phone {showTips ? "▴" : "▾"}
          </button>
        </div>

        <p className="min-h-[1.25rem] mb-3 text-sm text-[#81B29A] font-medium" aria-live="polite">
          {copied ? "Copied! Share or bookmark it" : ""}
        </p>

        {showTips && (
          <div className="mb-6 mx-auto max-w-md text-left text-sm text-[#3D405B]/75 leading-relaxed rounded-2xl bg-[#81B29A]/10 p-4">
            <p className="mb-2">
              <span className="font-semibold text-[#3D405B]">iPhone:</span> tap the Share button (the square with an arrow) at the bottom of Safari, then tap <span className="font-semibold">Add to Home Screen</span>.
            </p>
            <p>
              <span className="font-semibold text-[#3D405B]">Android:</span> tap the three-dot menu (⋮) in Chrome, then tap <span className="font-semibold">Add to Home screen</span>.
            </p>
          </div>
        )}

        <p className="text-[#3D405B]/30 text-xs">
          Free to follow • No sign-up needed
        </p>
      </div>
    </section>
  );
}
