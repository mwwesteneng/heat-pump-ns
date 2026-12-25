"use client";

import { useEffect, useState } from "react";
import { imageStyle, imageStyles, type ImageStyle } from "@/content/imageStyle";

const KEY = "image-style";
// Knop waarmee bezoekers wisselen tussen foto's en illustraties. De keuze wordt in de browser onthouden.
export function ImageStyleSwitch() {
  const [style, setStyle] = useState<ImageStyle>(imageStyle);

  useEffect(() => {
    const saved = imageStyles.find((o) => o.value === localStorage.getItem(KEY));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- eenmalig na mount, bewust
    if (saved) setStyle(saved.value);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.images = style;
  }, [style]);

  return (
    <div className="style-switch" role="group" aria-label="Image style">
      {imageStyles.map((o) => (
        <button
          key={o.value} type="button" aria-pressed={style === o.value}
          onClick={() => { localStorage.setItem(KEY, o.value); setStyle(o.value); }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
