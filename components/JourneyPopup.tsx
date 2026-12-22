"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EmailSignup from "./EmailSignup";

const SITE_URL = "https://katherine-marie.com";

export default function JourneyPopup() {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTips, setShowTips] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("journeyPopupSeen")) {
        const timer = setTimeout(() => setShow(true), 2000);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);

  function dismiss() {
    setShow(false);
    try { localStorage.setItem("journeyPopupSeen", "1"); } catch {}
  }

  async function copyLink() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE_URL);
      ok = true;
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
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {}
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } else {
      setShowTips(true);
    }
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4"
          onClick={dismiss}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="journey-popup-title"
          >
            {/* Gradient top bar */}
            <div className="h-2 bg-gradient-to-r from-[#E07A5F] to-[#81B29A]" />

            <div className="p-6 sm:p-8 text-center">
              {/* Icon */}
              <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E07A5F] to-[#81B29A] flex items-center justify-center text-3xl mb-6">
                🛤️
              </div>

              <h2 id="journey-popup-title" className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#3D405B] mb-3">
                Follow along on the road!
              </h2>
              <p className="text-[#3D405B]/70 mb-6 leading-relaxed">
                Get an email whenever a new story from Thailand &amp; our road trips is posted. Or save this site to your phone&apos;s home screen so you never miss a post.
              </p>

              {/* Email alerts */}
              <div className="mb-5 text-left">
                <EmailSignup variant="light" />
              </div>

              <p className="mb-3 text-xs tracking-[0.2em] uppercase text-[#3D405B]/40">or follow along your way</p>

              {/* Site link, visible so it can be copied by hand too */}
              <p className="mb-4 text-sm font-semibold tracking-wide text-[#3D405B]/80 select-all break-all">
                katherine-marie.com
              </p>

              {/* CTA */}
              <button
                type="button"
                onClick={copyLink}
                className="inline-block w-full py-3 rounded-2xl border-2 border-[#3D405B]/20 text-[#3D405B] font-semibold hover:border-[#E07A5F]/40 transition-colors cursor-pointer"
              >
                {copied ? "✓ Copied!" : "🔗 Copy Site Link"}
              </button>
              <p className="mt-2 min-h-[1.25rem] text-sm text-[#81B29A] font-medium" aria-live="polite">
                {copied ? "Copied! Share or bookmark it" : ""}
              </p>

              {/* How to save tip */}
              <button
                type="button"
                onClick={() => setShowTips((v) => !v)}
                aria-expanded={showTips}
                className="inline-block mt-2 text-[#3D405B]/60 hover:text-[#E07A5F] transition-colors text-sm cursor-pointer"
              >
                📱 How to save to your phone {showTips ? "▴" : "▾"}
              </button>
              {showTips && (
                <div className="mt-3 text-left text-sm text-[#3D405B]/75 leading-relaxed rounded-2xl bg-[#81B29A]/10 p-4">
                  <p className="mb-2">
                    <span className="font-semibold text-[#3D405B]">iPhone:</span> tap the Share button (the square with an arrow) at the bottom of Safari, then tap <span className="font-semibold">Add to Home Screen</span>.
                  </p>
                  <p>
                    <span className="font-semibold text-[#3D405B]">Android:</span> tap the three-dot menu (⋮) in Chrome, then tap <span className="font-semibold">Add to Home screen</span>.
                  </p>
                </div>
              )}

              {/* Dismiss */}
              <button
                onClick={dismiss}
                className="block mx-auto mt-4 text-[#3D405B]/40 hover:text-[#3D405B]/60 text-xs transition-colors"
              >
                No thanks, I&apos;ll explore first
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
