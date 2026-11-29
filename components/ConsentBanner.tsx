"use client";

import { useEffect, useState } from "react";

// Banner consent cookie + Consent Mode v2 — port 1:1 site-consent.js xssr@ec66035.
const KEY = "xlsr_cookie_consent";

function lsGet(): { v: string; ts: number } | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

function lsSet(v: string): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v, ts: Date.now() }));
  } catch {
    /* abaikan */
  }
}

function applyConsent(v: string): void {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag === "function") {
    const g = v === "granted" ? "granted" : "denied";
    w.gtag("consent", "update", {
      analytics_storage: g,
      ad_storage: g,
      ad_user_data: g,
      ad_personalization: g,
    });
  }
}

export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const saved = lsGet();
    if (saved && saved.v) {
      applyConsent(saved.v);
      return;
    }
    // Tampilkan halus hanya setelah pengguna mulai scroll (>320px) agar Hero CTA mobile 100% bersih
    const onScroll = () => {
      if (window.scrollY > 320) {
        setShow(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  const pilih = (v: string) => {
    lsSet(v);
    applyConsent(v);
    setShow(false);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        #xlsr-consent {
          position: fixed;
          left: 20px;
          bottom: 20px;
          z-index: 10001;
          max-width: 320px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
          padding: 14px 16px;
          font-size: 12.5px;
          line-height: 1.5;
          color: #334155;
          font-family: inherit;
          animation: consentFadeIn 0.3s ease-out;
        }
        @media (max-width: 768px) {
          #xlsr-consent {
            left: 12px;
            right: 12px;
            bottom: 78px; /* Posisi presisi di atas sticky mobile bar agar tidak saling menumpuk */
            max-width: calc(100vw - 24px);
            padding: 12px 14px;
          }
        }
        @keyframes consentFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` }} />
      <div
        id="xlsr-consent"
        role="dialog"
        aria-label="Persetujuan cookie"
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <span style={{ color: "#334155", fontSize: "11.5px", lineHeight: 1.35, flex: "1 1 160px" }}>
            Situs ini memakai cookie analitik.{" "}
            <a href="/kebijakan-privasi/" style={{ color: "#037e64", fontWeight: 700, textDecoration: "underline" }}>
              Privasi
            </a>
          </span>
          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => pilih("granted")}
              style={{
                background: "#037e64",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 11.5,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Izinkan
            </button>
            <button
              type="button"
              onClick={() => pilih("denied")}
              style={{
                background: "#f8fafc",
                color: "#475569",
                border: "1px solid #cbd5e1",
                padding: "6px 10px",
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 11.5,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Esensial
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
