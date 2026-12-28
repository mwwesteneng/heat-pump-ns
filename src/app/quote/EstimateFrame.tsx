"use client";

import { useEffect, useRef } from "react";

const origin = "https://customers.backedbyample.com";
const src = `${origin}/qe/heat-pumps-nw-ltd/embed`;

// Rekenhulp van Ample. Hij stuurt bij elke stap zijn hoogte door, zodat er geen tweede schuifbalk ontstaat.
export function EstimateFrame() {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    function onMessage(e: MessageEvent) {
      // Alleen berichten van de rekenhulp zelf.
      if (e.origin !== origin || e.source !== el?.contentWindow || e.data?.type !== "qe:height") return;
      const height = Number(e.data.value);
      if (Number.isFinite(height)) el.style.height = `${Math.max(400, Math.ceil(height))}px`;
    }
    window.addEventListener("message", onMessage);
    // Pas laden als er geluisterd wordt, anders kan het eerste bericht gemist worden.
    if (!el.src) el.src = src;
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame} className="estimate" title="Quick Estimate" aria-label="Get a quick heat pump estimate"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
