import type { ReactNode } from "react";
import { social } from "@/content/social";

const icons: Record<(typeof social)[number]["name"], ReactNode> = {
  Facebook: <path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.94 2 14.64 2 11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.500Z" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </>
  ),
  LinkedIn: <path fill="currentColor" d="M6.940 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM7 8.480H3V21h4V8.480Zm6.320 0H9.340V21h3.940v-6.570c0-3.660 4.770-4 4.770 0V21H22v-7.930c0-6.170-7.060-5.940-8.720-2.910l.040-1.680Z" />,
  YouTube: (
    <path
      fill="currentColor" fillRule="evenodd"
      d="M5 4.500h14a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4ZM10 8.300v7.400l6-3.700-6-3.700Z"
    />
  ),
};

export function SocialLinks() {
  return (
    <ul className="social">
      {social.map(({ name, url }) => (
        <li key={name}>
          <a href={url} aria-label={name} title={name}><svg viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg></a>
        </li>
      ))}
    </ul>
  );
}
