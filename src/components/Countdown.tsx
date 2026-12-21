"use client";

import { useEffect, useState } from "react";

// Telt de dagen af tot 1 januari. De datum wordt pas in de browser berekend,
// zodat de pagina statisch vooraf gebouwd kan worden.
export function Countdown() {
  const [text, setText] = useState("The 2026 grant ends soon");

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const days = Math.ceil((new Date(year + 1, 0, 1).getTime() - now.getTime()) / 864e5);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- eenmalig na mount, bewust
    setText(`${days} days left at ${year} grant rates`);
  }, []);

  return <div className="countdown">{text}</div>;
}
