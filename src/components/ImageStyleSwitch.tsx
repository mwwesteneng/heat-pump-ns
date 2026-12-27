"use client";

import { useEffect, useState } from "react";
import { imageStyle, imageStyleKey, imageStyles, type ImageStyle } from "@/content/imageStyle";

// Knop waarmee bezoekers wisselen tussen de versies van de site. De keuze wordt in de browser onthouden.
export function ImageStyleSwitch() {
  const [style, setStyle] = useState<ImageStyle>(imageStyle);

  useEffect(() => {
    const saved = imageStyles.find((o) => o.value === localStorage.getItem(imageStyleKey));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- eenmalig na mount, bewust
    if (saved) setStyle(saved.value);
  }, []);

  function choose(value: ImageStyle) {
    localStorage.setItem(imageStyleKey, value);
    document.documentElement.setAttribute("data-images", value);
    setStyle(value);
  }

  return (
    <div className="style-switch" role="group" aria-label="Site style">
      {imageStyles.map((o) => (
        <button
          key={o.value} type="button" aria-pressed={style === o.value}
          onClick={() => choose(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
