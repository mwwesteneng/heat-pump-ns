// Maakt de flyers voor verhuurders: één algemene en één per branch, als PDF met een voorbeeldplaatje in public/downloads.
// Ook de afvinklijst voor het huisbezoek (survey.html); alleen die: node scripts/flyers.mjs survey
// Gebruik: node scripts/flyers.mjs   (gebruikt Google Chrome; ander pad: CHROME=/pad/naar/chrome node scripts/flyers.mjs)
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";
import { branches } from "../src/content/branches.ts";
import { branchLogos } from "../src/content/branchLogos.ts";
import { surveyItems } from "../src/content/survey.ts";

// Vul deze gegevens in en draai het script opnieuw. Zolang er [haken] staan, houdt de flyer het woord "Draft".
const contact = { whatsapp: "[number]", email: "[email]", website: "[website]", mcs: "[MCS contractor and number]" };

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const run = promisify(execFile);
const source = join(import.meta.dirname, "flyer");
const out = join(import.meta.dirname, "../public/downloads");
const load = (file) => readFileSync(join(source, file), "utf8").replace("<head>", `<head><base href="${pathToFileURL(source)}/">`);
const [main, accent] = [...readFileSync(join(import.meta.dirname, "../src/components/BrandLogo.tsx"), "utf8").matchAll(/<path fill="var\(.*?\)" d="(.*?)"/gs)].map((m) => m[1]);
const draft = Object.values(contact).some((v) => v.includes("[")) ? "Draft. " : "";

function logo(name, area) {
  const extra = area ? branchLogos[area] : { text: "", line: "" };
  return `<svg class="logo" viewBox="0 0 831.5 ${area ? 256.5 : 216.8}" role="img" aria-label="${name}"><path fill="#062f08" d="${main}${extra.text}"/><path fill="#5cb50c" d="${accent}${extra.line}"/></svg>`;
}

const templates = { landlords: load("landlords.html"), "survey-checklist": load("survey.html") };
const images = pathToFileURL(join(import.meta.dirname, "../public/images/survey")).href;
const items = surveyItems.map((i) => `<li><img src="${images}/${i.id}.svg" alt=""><div><h2>${i.title}</h2><p>${i.text}</p></div><i></i></li>`).join("");

async function make({ slug, name: area, kind = "landlords" }) {
  const name = area ? `Heat Pumps RUS ${area}` : "Heat Pumps RUS";
  const file = `heat-pumps-rus-${slug ? `${slug}-` : ""}${kind}`;
  const dir = mkdtempSync(join(tmpdir(), "flyer-"));
  try {
    const values = { ...contact, draft, name, logo: logo(name, area), items };
    const html = join(dir, "flyer.html");
    writeFileSync(html, templates[kind].replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]));
    const base = ["--headless", "--disable-gpu", "--allow-file-access-from-files", "--hide-scrollbars"];
    const url = pathToFileURL(html).href;
    await run(chrome, [...base, `--user-data-dir=${dir}/a`, "--no-pdf-header-footer", `--print-to-pdf=${out}/${file}.pdf`, url], { timeout: 60000 });
    if (kind === "landlords") {
      await run(chrome, [...base, `--user-data-dir=${dir}/b`, "--window-size=794,1123", "--force-device-scale-factor=1.5", `--screenshot=${dir}/cover.png`, url], { timeout: 60000 });
      await sharp(join(dir, "cover.png")).resize(720).webp({ quality: 82 }).toFile(`${out}/${file}.webp`);
    }
    console.log(`${file}.pdf`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

mkdirSync(out, { recursive: true });
const survey = { kind: "survey-checklist" };
const jobs = process.argv[2] === "survey" ? [survey] : [survey, {}, ...branches];
// Vier tegelijk, zodat de computer niet dichtslibt.
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await make(jobs.shift()); }));
