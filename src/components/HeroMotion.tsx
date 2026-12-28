"use client";

import { useEffect, useState, type ReactNode } from "react";
import { shownStyles } from "@/content/imageStyle";
import { HeroFine } from "./HeroFine";
import { HeroHouse } from "./HeroHouse";

// De animatie in de opening. Elke versie van Motion heeft een eigen tekening; globals.css toont die van de gekozen versie.
const scenes: { style: (typeof shownStyles)[number]; name: string; label: string; /** blijft lopen, zonder knop */ loops?: boolean; scene: ReactNode }[] = [
  { style: "illustrations-green-motion", name: "scene-1", label: "A house being fitted with a heat pump, radiators, hot water and solar panels", scene: <HeroHouse /> },
  { style: "illustrations-green-motion-2", name: "scene-2", label: "A modern house where solar panels charge a battery and power a heat pump, which warms the radiators, hot water and underfloor heating", loops: true, scene: <HeroFine /> },
];

export function HeroMotion() {
  return scenes.filter((s) => shownStyles.includes(s.style)).map((s) => <Player key={s.name} {...s} />);
}

function Player({ name, label: description, loops, scene }: { name: string; label: string; loops?: boolean; scene: ReactNode }) {
  const [run, setRun] = useState(0);
  const [state, setState] = useState<"playing" | "paused" | "done">("playing");
  const label = { playing: "Pause animation", paused: "Play animation", done: "Replay animation" }[state];

  // Een andere versie gekozen: de animatie begint vooraan.
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setRun((n) => n + 1);
      setState("playing");
    });
    observer.observe(document.documentElement, { attributeFilter: ["data-images"] });
    return () => observer.disconnect();
  }, []);

  function press() {
    if (state === "done") setRun(run + 1);
    setState(state === "playing" ? "paused" : "playing");
  }

  return (
    <div className={`hero-house ${name}`} data-state={state}>
      <svg
        key={run} viewBox="0 0 1000 560" role="img" aria-label={description}
        onAnimationEnd={(e) => { if ((e.target as Element).classList.contains("hh-last")) setState("done"); }}
      >
        {scene}
      </svg>
      {!loops && <button type="button" className="hh-button" aria-label={label} title={label} onClick={press}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={{ playing: "M9 6v12M15 6v12", paused: "M8 5.5v13l10-6.5Z", done: "M5 12a7 7 0 1 0 2.3-5.2M7 3v4h4" }[state]} />
        </svg>
      </button>}
    </div>
  );
}
