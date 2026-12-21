/* eslint-disable @next/next/no-img-element */
// Balk in de footer met de bedrijven uit de groep.
// - UK Property Partners: logo overgenomen van ukpropertypartners.nl
// - WeBuy2Sell: logo overgenomen van webuy2sell.co.uk (kleuren van hun donkere thema)
// - SpencerReid: beeldmerk + woordmerk overgenomen van spencerreid.co.uk
// - Scaffolding 'R US en Masterbuild: TIJDELIJKE logo's, vervangen zodra er een echt logo is

type Company = { name: string; url?: string; logo: React.ReactNode };

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif" };

function UkppLogo() {
  return (
    <svg className="glogo" viewBox="0 0 620 120" role="img" aria-label="UK Property Partners">
      <rect x="6" y="6" width="608" height="108" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.75" />
      <rect x="13" y="13" width="594" height="94" fill="none" stroke="#c9a84c" strokeWidth="0.8" />
      <text x="310" y="79" textAnchor="middle" style={serif} fontWeight="500" fontSize="58" fill="#ffffff" letterSpacing="0.5">
        <tspan fill="#d8bd6a">UK</tspan> <tspan>Property Partners</tspan>
      </text>
    </svg>
  );
}

function WeBuy2SellLogo() {
  return (
    <svg className="glogo" viewBox="0 0 608 112" role="img" aria-label="WeBuy2Sell">
      <rect x="298.40" y="10.00" width="92" height="92" rx="14" fill="#f5a300" /><path d="M0,0 L20,0 L33,68 L46,22 L64,22 L77,68 L90,0 L110,0 L88,100 L68,100 L55,52 L42,100 L22,100 Z" fill="#f2efe8" transform="translate(24.00,26) scale(0.6000)" /><path d="M0,0 L66,0 L66,20 L20,20 L20,40 L58,40 L58,60 L20,60 L20,80 L66,80 L66,100 L0,100 Z" fill="#f2efe8" transform="translate(96.00,26) scale(0.6000)" /><path d="M0,0 L62,0 L62,44 L20,44 L20,56 L68,56 L68,100 L0,100 Z M20,16 L42,16 L42,28 L20,28 Z M20,72 L48,72 L48,84 L20,84 Z" fill="#f2efe8" fillRule="evenodd" transform="translate(141.60,26) scale(0.6000)" /><path d="M0,0 L20,0 L20,80 L50,80 L50,0 L70,0 L70,100 L0,100 Z" fill="#f2efe8" transform="translate(188.40,26) scale(0.6000)" /><path d="M0,0 L22,0 L35,38 L48,0 L70,0 L46,62 L46,100 L24,100 L24,62 Z" fill="#f2efe8" transform="translate(236.40,26) scale(0.6000)" /><path d="M0,0 L66,0 L66,58 L20,58 L20,80 L66,80 L66,100 L0,100 L0,40 L46,40 L46,20 L0,20 Z" fill="#10161b" transform="translate(330.54,35.0) scale(0.4200)" /><path d="M66,0 L66,20 L20,20 L20,40 L66,40 L66,100 L0,100 L0,80 L46,80 L46,60 L0,60 L0,0 Z" fill="#f2efe8" transform="translate(410.40,26) scale(0.6000)" /><path d="M0,0 L66,0 L66,20 L20,20 L20,40 L58,40 L58,60 L20,60 L20,80 L66,80 L66,100 L0,100 Z" fill="#f2efe8" transform="translate(456.00,26) scale(0.6000)" /><path d="M0,0 L20,0 L20,80 L64,80 L64,100 L0,100 Z" fill="#f2efe8" transform="translate(501.60,26) scale(0.6000)" /><path d="M0,0 L20,0 L20,80 L64,80 L64,100 L0,100 Z" fill="#f2efe8" transform="translate(546.00,26) scale(0.6000)" />
    </svg>
  );
}

function SpencerReidLogo() {
  return (
    <span className="sr-logo" role="img" aria-label="Spencer Reid">
      <img src="/images/group/spencerreid-mark.png" alt="" />
      <span>
        <span className="sr-name" style={serif}>SPENCER REID</span>
        <span className="sr-sub">Architects · Planning Consultants</span>
      </span>
    </span>
  );
}

// Tijdelijk logo: steigerframe (staanders, liggers en een schoor) in signaalgeel.
function ScaffoldingLogo() {
  return (
    <span className="tmp-logo" role="img" aria-label="Scaffolding 'R US">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#ffc400" />
        <path d="M11 6v28M29 6v28M8 13h24M8 27h24M11 27L29 13" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
      <span className="tmp-text">
        <span className="tmp-top">Scaffolding</span>
        <span className="tmp-main">&rsquo;R US</span>
      </span>
    </span>
  );
}

// Tijdelijk logo: drie gestapelde bouwblokken onder een dakvorm.
function MasterbuildLogo() {
  return (
    <span className="tmp-logo" role="img" aria-label="Masterbuild">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#2f6fed" />
        <path d="M8 18L20 8l12 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="11" y="21" width="8" height="5" rx="1" fill="#fff" />
        <rect x="21" y="21" width="8" height="5" rx="1" fill="#fff" />
        <rect x="16" y="28" width="8" height="5" rx="1" fill="#fff" />
      </svg>
      <span className="tmp-text tmp-inline">
        <span className="tmp-main">MASTER</span><span className="tmp-light">BUILD</span>
      </span>
    </span>
  );
}

const companies: Company[] = [
  { name: "UK Property Partners", url: "https://www.ukpropertypartners.nl", logo: <UkppLogo /> },
  { name: "Scaffolding 'R US", logo: <ScaffoldingLogo /> },
  { name: "SpencerReid", url: "https://www.spencerreid.co.uk", logo: <SpencerReidLogo /> },
  { name: "Masterbuild", logo: <MasterbuildLogo /> },
  { name: "WeBuy2Sell", url: "https://www.webuy2sell.co.uk", logo: <WeBuy2SellLogo /> },
];

export function GroupCompanies() {
  return (
    <div className="group">
      <h4>Part of the group</h4>
      <ul>
        {companies.map((c) => (
          <li key={c.name}>
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" title={c.name}>{c.logo}</a>
            ) : (
              <span title={c.name}>{c.logo}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
