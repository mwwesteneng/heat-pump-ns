"use client";

import { useRef, useState } from "react";
import { hero } from "@/content/home";

// Achtergrondvideo met pauzeknop: het enige deel van de hero dat in de browser moet draaien.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  return (
    <>
      <video ref={ref} autoPlay muted loop playsInline poster={hero.poster}>
        <source src={hero.video} type="video/mp4" />
      </video>
      <button className="pause" aria-label={paused ? "Play video" : "Pause video"} onClick={toggle}>
        {paused ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M3 1l10 6-10 6z" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="2" y="1" width="3.5" height="12" rx="1" /><rect x="8.5" y="1" width="3.5" height="12" rx="1" /></svg>
        )}
      </button>
    </>
  );
}
