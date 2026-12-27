// Alle inhoud van de homepage op één plek (Engelstalig). Foto's staan in /public/images.

export const hero = {
  poster: "/images/hero-gezin-woonkamer.jpg",
  /** Beeld in de RUS-versies: de warmtepomp naast de streep. */
  brandPoster: "/images/warmtepomp-muur.jpg",
  // Leeg ("") = geen achtergrondvideo, alleen de foto.
  video: "",
};

export const grantImage = "/images/rijtjeshuizen.jpg";
export const promoImage = "/images/thuisbatterij-omvormer.jpg";
export const ecoImage = "/images/woonwijk-luchtfoto.jpg";

export const solutions = [
  { title: "Smart heating", text: "Use less gas, or get off gas entirely. A warm home with less fossil fuel.", img: "/images/warm-op-de-bank.jpg" },
  { title: "Powerful cooling", text: "Cool every room like an air conditioner, through your existing radiators and your heat pump.", img: "/images/radiator-interieur.jpg" },
  { title: "Control your energy", text: "Store your own power and buy more when prices are low. Your power, your moment.", img: "/images/thermostaat.jpg" },
];

export type Product = {
  key: "hybrid" | "alle" | "chill" | "battery";
  label: string;
  title: string;
  sub: string;
  cta: string;
  img: string;
  imageLeft: boolean;
  /** true = sfeerfoto die het hele vlak vult, false = vrijstaande productfoto */
  photo?: boolean;
  specs: { small: string; value: string }[];
};

export const products: Product[] = [
  {
    key: "hybrid", label: "Hybrid", title: "Powerful hybrid heat pump", sub: "Works together with your existing boiler", cta: "Discover Hybrid",
    img: "/images/warmtepomp-tuinpad.jpg", imageLeft: true, photo: true,
    specs: [{ small: "Uses", value: "Less gas" }, { small: "BUS grant", value: "Not eligible" }, { small: "Also suits", value: "Limited insulation" }],
  },
  {
    key: "alle", label: "All-Electric", title: "Fully electric heat pump", sub: "Ready for a gas-free home", cta: "Discover All-Electric",
    img: "/images/warmtepomp-gazon.jpg", imageLeft: false, photo: true,
    specs: [{ small: "BUS grant", value: "£7,500 if eligible" }, { small: "Worry-free", value: "Completely gas-free" }, { small: "Replaces", value: "Your gas boiler" }],
  },
  {
    key: "chill", label: "Chill", title: "Powerful cooling, smart heating", sub: "The smart alternative to air conditioning", cta: "Discover Chill",
    img: "/images/radiator-interieur.jpg", imageLeft: true, photo: true,
    specs: [{ small: "As powerful as", value: "A split-unit AC" }, { small: "Smartly linked to", value: "Existing radiators" }, { small: "Store it or", value: "Move it around" }],
  },
  {
    key: "battery", label: "HomeBattery", title: "The modular smart home battery", sub: "Smart energy storage for your home", cta: "Discover HomeBattery",
    img: "/images/thuisbatterij-omvormer.jpg", imageLeft: false, photo: true,
    specs: [{ small: "Store your own", value: "Solar power" }, { small: "Availability", value: "Coming soon" }, { small: "During outages", value: "Full backup" }],
  },
];

export const services = [
  { title: "Green energy, dynamic prices", name: "Heat Pumps NW Energy", cta: "Discover Energy" },
  { title: "The smartest software for energy optimisation", name: "EnergyOS", cta: "Discover EnergyOS" },
  { title: "Full control with the Heat Pumps NW app", name: "Heat Pumps NW app", cta: "Discover our app" },
  { title: "Extra peace of mind with Care", name: "Heat Pumps NW Care", cta: "Discover Care" },
];

// brandText: het brandbook staat geen besparing toe die niet per woning is berekend.
export const ecosystem: { title: string; text: string; brandText?: string }[] = [
  { title: "Start with Hybrid", text: "The Hybrid heats your home together with your gas boiler. You use less energy and your monthly bill goes down. Because this heat pump sits outside, it is the ideal first step towards a sustainable home.", brandText: "The Hybrid heats your home together with your gas boiler, so you use less gas. What that means for your bill depends on your home. We work it out before you decide." },
  { title: "Ready to go gas-free", text: "The All-Electric replaces your gas boiler, so your home is heated fully electrically. The system draws heat from the outside air and stores it indoors, so you always have enough hot water." },
  { title: "Need cooling?", text: "Chill works together with our heat pumps, giving you one smart system to cool and heat powerfully and sustainably. Cool any room quickly and efficiently through your existing pipework." },
  { title: "Store your energy for later", text: "With HomeBattery you store self-generated power and cheap grid power, so you can use it whenever you need it. EnergyOS controls your HomeBattery smartly and automatically works out what earns you the most.", brandText: "With HomeBattery you store self-generated power and grid power, so you can use it whenever you need it. Our home battery range is coming soon." },
];

export const news = [
  { date: "24 Nov 2026", min: "5 min", cat: "News", title: "Polar vortex collapses early: are we in for a cold winter?", img: "/images/besneeuwde-straat.jpg" },
  { date: "25 Dec 2026", min: "3 min", cat: "Guide", href: "/learn", title: "How does a heat pump work, and does it suit your home?", img: "/images/daken-zonnepanelen.jpg" },
  { date: "29 Sep 2026", min: "6 min", cat: "Insights", title: "Never left in the cold: how All-Electric kept homes warm this winter", img: "/images/monteur-ketel.jpg" },
];
