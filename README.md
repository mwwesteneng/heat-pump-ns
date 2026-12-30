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

Elke bezoeker ziet **Motion 2** (`src/components/HeroFine.tsx`): in de opening bouwt een modern huis zich op, daarna blijven stroom en warmte lopen. De keuzeknop staat uit; met de knop aan is ook **Motion 1** (`HeroHouse.tsx`) te kiezen. De instellingen staan in `src/content/imageStyle.ts` (`imageStyle` en `showImageSwitch`).
Uitgezet, maar nog te gebruiken door ze aan `imageStyles` toe te voegen, zijn Lime en deze versies met het logo overal in de originele groene kleuren:

- `illustrations-green` (**Green 1**): gebroken wit, donkergroene knoppen, zonnig geel in de illustraties.
- `illustrations-green-2` (**Green 2**): koraal.
- `illustrations-green-3` (**Green 3**): mint.
- `illustrations-green-4` (**Green 4**): hemelsblauw met donkergroene knoppen.
- `illustrations-green-5` (**Green 5**): meer groen, met warm crème en zonnig geel.
- `illustrations-green-6` (**Green 6**): crème, perzik, bruin, oranje en petrol naar backedbyample.com, met het logogroen als contrast.

Op de opening van Motion na is de opbouw overal gelijk; alleen de kleuren verschillen.

De andere versies staan uit maar zitten nog in de code:

- `rus-blue` (**RUS Blue**): volledige huisstijl uit het brandbook van Heat Pumps RUS, met logo, kleuren, Archivo, de streep en illustraties in navy en cyaan.
- `rus-orange` (**RUS Orange**): dezelfde opbouw, met de kleuren en illustraties van Orange en een logo in crème en oranje. Dit wijkt af van het brandbook.

Die stijl staat onderaan `src/app/globals.css`; teksten die meewisselen lopen via `src/components/Branded.tsx`.
De illustraties worden getekend door `node scripts/illustrations.mjs`.

## Branches

`src/content/branches.ts` bevat de gebieden in het menu; elk gebied krijgt een pagina op `/branches/...`.
Alleen op die pagina's staat het gebied onder het logo. De letters daarvoor maakt `scripts/branch-logos.py`.

## Social media

De knoppen in de footer staan in `src/content/social.ts`. Vul daar de adressen van de accounts in (nu nog `#`).

## Flyers

Elke branchpagina heeft een downloadknop voor de flyer van dat gebied, de homepage voor de algemene (`src/components/FlyerCard.tsx`).
`node scripts/flyers.mjs` maakt ze allemaal opnieuw uit `scripts/flyer/landlords.html`. Doe dat ook na het toevoegen van een branch.
De afvinklijst voor het huisbezoek komt uit `scripts/flyer/survey.html` en `src/content/survey.ts`; alleen die opnieuw maken: `node scripts/flyers.mjs survey`.
Vul vóór publicatie de contactgegevens bovenin `scripts/flyers.mjs` in; het woord "Draft" verdwijnt dan vanzelf.

## Rekenhulp

`/quote` toont de rekenhulp van Ample in een iframe (`src/app/quote/EstimateFrame.tsx`). Inhoud, kleuren en de naam in de rekenhulp beheert Ample.

## Contactformulier laten mailen

Kopieer `.env.example` naar `.env.local` en vul `RESEND_API_KEY` en `CONTACT_TO` in.
Zonder die waarden worden aanvragen lokaal alleen in de terminal getoond.

## Live

Vercel zet elke push naar `main` live op https://heat-pump-ns.vercel.app.
Stel daar `RESEND_API_KEY`, `CONTACT_TO` en eventueel `CONTACT_FROM` in; zonder die waarden geeft het
contactformulier live een foutmelding.

## Subsidiecheck en huisbezoek

- `/grant-check`: vragen, regels en teksten staan in `src/content/grantCheck.ts`. Kijk de regels na als de Boiler Upgrade Scheme verandert. Het hogere bedrag voor olie en LPG stopt vanzelf na 31 maart 2027.
- `/survey-guide`: de afvinklijst staat in `src/content/survey.ts`, de tekeningen in `public/images/survey`.
- De knop "Send us your answers" in de uitslag verschijnt pas als `RESEND_API_KEY` en `CONTACT_TO` in Vercel staan (en de site daarna opnieuw is gepubliceerd).
