# Heat Pump NS – website (Next.js)

Oefenproject: een marketingsite voor warmtepompen, gebouwd met **Next.js 16** (App Router, TypeScript).
De opbouw en vormgeving zijn nagemaakt van een bestaande warmtepompsite, als test van wat er mogelijk is.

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

## Contactformulier laten mailen

Kopieer `.env.example` naar `.env.local` en vul `RESEND_API_KEY` en `CONTACT_TO` in.
Zonder die waarden worden aanvragen alleen in de terminal getoond.

## Let op

Een deel van de afbeeldingen en de hero-video wordt nog geladen van de site die als voorbeeld diende.
Vervang die door eigen materiaal voordat de site echt live gaat.
