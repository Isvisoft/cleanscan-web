"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";

const KEY = "cleanscan_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem(KEY);
    const sync = window.setTimeout(() => setAccepted(v === "accepted"), 0);
    if (!v) {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => { window.clearTimeout(id); window.clearTimeout(sync); };
    }
    return () => window.clearTimeout(sync);
  }, []);

  useEffect(() => {
    if (!accepted) return;
    function track(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const source = window.location.pathname;
      if (!source.startsWith("/templates/")) return;
      const destination = new URL(link.href, window.location.origin);
      if (destination.origin !== window.location.origin) return;
      const path = destination.pathname;
      if (path.startsWith("/downloads/") && path.endsWith(".pdf")) {
        sendGAEvent("event", "template_download_click", { template_path: source, file_path: path });
      } else if (path.startsWith("/solutions/") || ["/cleaning-management-software/", "/cleaning-checklist-app/", "/cleaning-schedule-app/", "/contact/", "/pricing/"].includes(path)) {
        sessionStorage.setItem("cleanscan_template_source", source);
        sendGAEvent("event", "template_product_click", { template_path: source, destination_path: path });
      }
    }
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, [accepted]);

  const save = (value: "accepted" | "rejected") => {
    localStorage.setItem(KEY, value);
    setAccepted(value === "accepted");
    setVisible(false);
  };

  if (!visible) return accepted ? <GoogleAnalytics gaId="G-CJXCN6HZTL" /> : null;

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookies notice">
      <p>
        We use technical cookies and, with your permission, analytics cookies to improve your experience.
        You can accept or reject optional cookies.
      </p>
      <div className="cookie-actions">
        <button onClick={() => save("rejected")} className="cookie-btn ghost">Reject</button>
        <button onClick={() => save("accepted")} className="cookie-btn">Accept</button>
      </div>
      <p className="cookie-links">
        <Link href="/privacy-policy/">Privacy Policy</Link>
        <span> · </span>
        <Link href="/cookie-policy/">Cookie Policy</Link>
      </p>
    </div>
  );
}
