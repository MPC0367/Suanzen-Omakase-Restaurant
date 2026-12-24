"use client";

import { useEffect, useState } from "react";

/**
 * "Cookie settings": opens the question again (public/consent.js listens for
 * the attribute). Drawn only once that script says it is running, so nobody
 * without scripts, or on a preview, is given a button that does nothing.
 */
export default function CookieSettings({ label, className }: { label: string; className?: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const on = () => setReady(true);
    if ((window as unknown as { o2Cookies?: boolean }).o2Cookies) on();
    window.addEventListener("o2cookies", on);
    return () => window.removeEventListener("o2cookies", on);
  }, []);
  return ready ? <button type="button" className={className} data-cookie-settings="">{label}</button> : null;
}
