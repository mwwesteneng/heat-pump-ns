"use client";

import { useState } from "react";
import { surveyItems } from "@/content/survey";

// Afvinklijst; de vinkjes blijven alleen op deze pagina staan en worden nergens bewaard.
export function SurveyList() {
  const [ready, setReady] = useState<string[]>([]);
  const toggle = (id: string) => setReady(ready.includes(id) ? ready.filter((x) => x !== id) : [...ready, id]);

  return (
    <>
      <div className="survey-top">
        <p role="status"><strong>{ready.length} of {surveyItems.length}</strong> ready</p>
        <a className="btn btn-ghost" href="/downloads/heat-pumps-rus-survey-checklist.pdf" download>Download the checklist (PDF)</a>
      </div>
      <ul className="survey-list">
        {surveyItems.map((item) => (
          <li key={item.id}>
            <label>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/survey/${item.id}.svg`} alt="" width={320} height={220} />
              <span className="survey-text">
                <small>{item.kind}</small>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </span>
              <span className="survey-tick"><input type="checkbox" checked={ready.includes(item.id)} onChange={() => toggle(item.id)} />Ready</span>
            </label>
            {item.id === "epc" && <a href="https://www.gov.uk/find-energy-certificate">Find your EPC</a>}
          </li>
        ))}
      </ul>
    </>
  );
}
