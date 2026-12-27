# Heat Pumps NW – website (Next.js)

Marketingsite voor warmtepompen, gebouwd met **Next.js 16** (App Router, TypeScript).

## Starten

```bash
npm install
npm run dev
```

Open daarna http://localhost:3000.

## Wat zit erin

- **Homepage** (`src/app/page.tsx`), opgedeeld in componenten in `src/components/`
- **Inhoud** (teksten en afbeeldingen) op één plek: `src/content/home.ts`
- **Contactpagina** (`/contact`) met een Server Action (`src/app/contact/actions.ts`):
  invoercontrole op de server, honeypot tegen spam en mail via [Resend](https://resend.com)
- **Footer** met de bedrijven uit de groep: `src/components/GroupCompanies.tsx`

## Versies van de site

`src/content/imageStyle.ts` bepaalt welke beelden de site standaard toont en of de keuzeknop rechtsonder zichtbaar is (`showImageSwitch`).
De site toont nu alleen **Lime**; de andere versies staan uit maar zitten nog in de code:

- `rus-blue` (**RUS Blue**): volledige huisstijl uit het brandbook van Heat Pumps RUS, met logo, kleuren, Archivo, de streep en illustraties in navy en cyaan.
- `rus-orange` (**RUS Orange**): dezelfde opbouw, met de kleuren en illustraties van Orange en een logo in crème en oranje. Dit wijkt af van het brandbook.

Die stijl staat onderaan `src/app/globals.css`; teksten die meewisselen lopen via `src/components/Branded.tsx`.
De illustraties worden getekend door `node scripts/illustrations.mjs`.

## Branches

`src/content/branches.ts` bevat de gebieden in het menu; elk gebied krijgt een pagina op `/branches/...`.
Alleen op die pagina's staat het gebied onder het logo. De letters daarvoor maakt `scripts/branch-logos.py`.

## Contactformulier laten mailen

Kopieer `.env.example` naar `.env.local` en vul `RESEND_API_KEY` en `CONTACT_TO` in.
Zonder die waarden worden aanvragen lokaal alleen in de terminal getoond.

## Live

Vercel zet elke push naar `main` live op https://heat-pump-ns.vercel.app.
Stel daar `RESEND_API_KEY`, `CONTACT_TO` en eventueel `CONTACT_FROM` in; zonder die waarden geeft het
contactformulier live een foutmelding.
