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

export default function FollowBar() {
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

  const buttonClass =
    "inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-sm text-white font-medium border border-white/20 hover:bg-white/20 transition-all cursor-pointer";

  return (
    <section className="px-4 py-10">
      <div className="max-w-5xl mx-auto rounded-3xl shadow-2xl bg-gradient-to-r from-[#E07A5F] via-[#3D405B] to-[#81B29A] p-8 md:p-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <p className="text-white/70 text-sm tracking-wide">🛤️ Never miss the next mile</p>
            <h3 className="font-[family-name:var(--font-playfair)] text-white text-2xl md:text-3xl font-bold mt-1">
              Follow the Journey
            </h3>
            <p className="text-white/70 text-sm mt-2 max-w-sm">
              Get an email whenever a new story is posted, or save this site to your phone.
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button type="button" onClick={handleCopy} className={buttonClass}>
              {copied ? "✓ Copied!" : "🔗 Copy Site Link"}
            </button>
            <button
              type="button"
              onClick={() => setShowTips((v) => !v)}
              aria-expanded={showTips}
              className={buttonClass}
            >
              📱 Save to Phone {showTips ? "▴" : "▾"}
            </button>
          </div>
        </div>

        {/* Email alerts */}
        <div className="mt-6 mx-auto md:mx-0 w-full max-w-md">
          <EmailSignup variant="glass" />
        </div>

        <p className="min-h-[1.25rem] mt-1 text-center md:text-right text-sm text-white/90 font-medium" aria-live="polite">
          {copied ? "Copied! Share or bookmark it" : ""}
        </p>

        {showTips && (
          <div className="mt-2 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5 text-white/90 text-sm leading-relaxed text-left">
            <p className="font-semibold text-white mb-2">Add katherine-marie.com to your home screen:</p>
            <p className="mb-2">
              <span className="font-semibold text-white">iPhone:</span> tap the Share button (the square with an arrow) at the bottom of Safari, then tap <span className="font-semibold text-white">Add to Home Screen</span>.
            </p>
            <p>
              <span className="font-semibold text-white">Android:</span> tap the three-dot menu (⋮) in Chrome, then tap <span className="font-semibold text-white">Add to Home screen</span>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
