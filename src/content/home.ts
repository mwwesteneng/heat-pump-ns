// Alle inhoud van de homepage op één plek (Engelstalig). Eigen foto's staan in /public/images,
// overige afbeeldingen komen nog van de originele CDN (alleen voor deze oefenkloon).
const CDN = "https://cdn.prod.website-files.com/64b7e8bbb6f945a84ca508e1";
const CDN2 = "https://cdn.prod.website-files.com/64b7e8bbb6f945a84ca508e9";

export const hero = {
  poster: "/images/hero-gezin-woonkamer.jpg",
  // Leeg ("") = geen achtergrondvideo, alleen de foto. Nu tijdelijk de video van Quatt (alleen voor de oefenkloon).
  video: "https://s3.amazonaws.com/webflow-prod-assets/64b7e8bbb6f945a84ca508e1/6a959472aad5acd88aeeffe9_Homepage%20video%20small.mp4",
};

export const subsidyImage = `${CDN}/6ac8e324a963180e0cd7b94c_7b42c26d127e45734a16fb4cbddf85ea_subsidy-veilig.avif`;
export const promoImage = "/images/warmtepompen-villa.jpg";
export const ecoImage = "/images/woonwijk-luchtfoto.jpg";

export const solutions = [
  { title: "Smart heating", text: "Up to 80% lower energy bills, or get off gas entirely. A warm home, a lower bill.", img: "/images/warm-op-de-bank.jpg" },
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
  specs: { small: string; value: string; sup?: string }[];
};

export const products: Product[] = [
  {
    key: "hybrid", label: "Hybrid", title: "Powerful hybrid heat pump", sub: "Up to 80% lower energy bills", cta: "Discover Hybrid",
    img: "/images/warmtepomp-tuinpad.jpg", imageLeft: true, photo: true,
    specs: [{ small: "Save", value: "Up to €2,000 a year", sup: "1" }, { small: "Home value", value: "Up to 5% higher", sup: "2,3" }, { small: "Also suits", value: "Limited insulation" }],
  },
  {
    key: "alle", label: "All-Electric", title: "Fully electric heat pump", sub: "Ready for a gas-free home", cta: "Discover All-Electric",
    img: "/images/warmtepomp-gazon.jpg", imageLeft: false, photo: true,
    specs: [{ small: "Save", value: "Up to €2,300 a year", sup: "1" }, { small: "Worry-free", value: "Completely gas-free" }, { small: "Replaces", value: "Your gas boiler" }],
  },
  {
    key: "chill", label: "Chill", title: "Powerful cooling, smart heating", sub: "The smart alternative to air conditioning", cta: "Discover Chill",
    img: `${CDN}/69f2000ac4baacfc2290632e_chill-white.avif`, imageLeft: true,
    specs: [{ small: "As powerful as", value: "A split-unit AC" }, { small: "Smartly linked to", value: "Existing radiators" }, { small: "Store it or", value: "Move it around" }],
  },
  {
    key: "battery", label: "HomeBattery", title: "The modular smart home battery", sub: "Smart energy storage for your home", cta: "Discover HomeBattery",
    img: "/images/thuisbatterij-omvormer.jpg", imageLeft: false, photo: true,
    specs: [{ small: "Store your own", value: "Solar power" }, { small: "No more", value: "Feed-in charges" }, { small: "During outages", value: "Full backup" }],
  },
];

export const services = [
  { title: "Green energy, dynamic prices", name: "Heat Pump NS Energy", cta: "Discover Energy", img: `${CDN}/699ed9d7a55a7226cc53b199_App%20icon.svg` },
  { title: "The smartest software for energy optimisation", name: "EnergyOS", cta: "Discover EnergyOS", img: `${CDN}/69ce238ca0fcc4574dab5da5_01da2e16a0d13e88f383fd0dc6e28c01_logo-energyOS.svg` },
  { title: "Full control with the Heat Pump NS app", name: "Heat Pump NS app", cta: "Discover our app", img: `${CDN}/69ce23b72cc1c6a3fc2a3bc1_quatt-app-logo.svg` },
  { title: "Extra peace of mind with Care", name: "Heat Pump NS Care", cta: "Discover Care", img: `${CDN}/69ce23d9c227e81c8a6a9d4f_quatt-care-logo.svg` },
];

export const ecosystem = [
  { title: "Start with Hybrid", text: "The Hybrid heats your home together with your gas boiler. You use less energy and your monthly bill goes down. Because this heat pump sits outside, it is the ideal first step towards a sustainable home." },
  { title: "Ready to go gas-free", text: "The All-Electric replaces your gas boiler, so your home is heated fully electrically. The system draws heat from the outside air and stores it indoors, so you always have enough hot water." },
  { title: "Need cooling?", text: "Chill works together with our heat pumps, giving you one smart system to cool and heat powerfully and sustainably. Cool any room quickly and efficiently through your existing pipework." },
  { title: "Store your energy for later", text: "With HomeBattery you store self-generated power and cheap grid power, so you can use it whenever you need it. EnergyOS controls your HomeBattery smartly and automatically works out what earns you the most." },
];

export const news = [
  { date: "24 Nov 2026", min: "5 min", cat: "News", title: "Polar vortex collapses early: are we in for a cold winter?", img: "/images/besneeuwde-straat.jpg" },
  { date: "02 Nov 2026", min: "3 min", cat: "Insights", title: "Independent test: HomeBattery delivers the highest returns of all providers", img: "/images/daken-zonnepanelen.jpg" },
  { date: "29 Sep 2026", min: "6 min", cat: "Insights", title: "Never left in the cold: how All-Electric kept homes warm this winter", img: "/images/monteur-ketel.jpg" },
];

export const reviewVideos = [
  "/images/warmtepomp-muur.jpg",
  "/images/rijtjeshuizen.jpg",
];

export const partners = [
  { alt: "Vereniging Eigen Huis", src: `${CDN2}/69f34a7754dc4325f3dee63a_veh-50.svg` },
  { alt: "Rabobank", src: `${CDN2}/680a36efc631997432ed5fe1_logo-rabobank-greyscale.svg` },
  { alt: "Centraal Beheer", src: `${CDN2}/69f347e6f504ca5faba051ca_cb-grey.svg` },
  { alt: "DuurzaamXL", src: `${CDN2}/6ae0d2fa2eba5f45600fff06_69faf79c68e76e3c4e15ac18_duurzaaamxl2.avif` },
  { alt: "Home Q Go", src: `${CDN2}/680a36b4a64e6c22cd8621c0_logo-homeqgo-greyscale.svg` },
  { alt: "Eneco", src: `${CDN2}/6ae0d2fc2eba5f45600fff8a_68399a63399c76d7c982a9e7_Eneco.png` },
  { alt: "Prets", src: `${CDN2}/6a19aa7a88301fbc42ba7df0_Property%201%3DVariant3.svg` },
];

export const certs = [
  { alt: "Techniek Nederland", src: `${CDN}/663b4488f0f761c8afd58152_TN_logo_quatt%201.webp` },
  { alt: "VCA", src: `${CDN}/670e3b144834a74fbde74bf1_vca-logo-rgb-wit-277x300.webp` },
  { alt: "InstallQ", src: `${CDN}/663b44889485808c7d4d57df_InstallQ_logo_quatt%201.webp` },
  { alt: "BRE", src: `${CDN}/670e3ada88c7e365aa2dd4ad_BRE_Certification_blue%201.png` },
  { alt: "NVWP", src: `${CDN}/67039f06660cee43d9301a2a_MasterLOGO_NVWP.png` },
];
