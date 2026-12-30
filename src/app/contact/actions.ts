"use server";

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  postcode: string;
  subject: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Partial<Record<keyof ContactValues | "consent", string>>;
  values?: ContactValues;
};

const SUBJECTS = ["Consultation", "Quote", "Existing installation", "Grant check", "Other"];

function field(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: dit veld is onzichtbaar voor mensen. Vult iemand het in, dan is het een bot.
  // We doen alsof het gelukt is, zodat de bot niet leert dat hij is tegengehouden.
  if (field(formData, "website", 200)) {
    return { status: "success" };
  }

  const values: ContactValues = {
    name: field(formData, "name", 100),
    email: field(formData, "email", 200),
    phone: field(formData, "phone", 30),
    postcode: field(formData, "postcode", 12).toUpperCase(),
    subject: field(formData, "subject", 50),
    message: field(formData, "message", 5000),
  };

  // Controle op de server: de browser-controle kan altijd worden omzeild.
  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !/^[+\d][\d\s-]{7,}$/.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  // Algemene controle, zodat zowel 1234 AB (NL) als B3H 1A1 (CA) of SW1A 1AA (UK) worden geaccepteerd.
  if (values.postcode && !/^[A-Z0-9][A-Z0-9 -]{2,10}$/.test(values.postcode)) errors.postcode = "Please enter a valid postal code.";
  if (!SUBJECTS.includes(values.subject)) errors.subject = "Please choose a subject.";
  if (values.message.length < 10) errors.message = "Your message is too short (at least 10 characters).";
  if (formData.get("consent") !== "on") errors.consent = "Please agree so we can contact you.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  try {
    await sendMail(values);
  } catch (err) {
    console.error("[contact] versturen mislukt:", err);
    return { status: "error", message: "Something went wrong while sending. Please try again later.", values };
  }

  return { status: "success" };
}

// Verstuurt de aanvraag via Resend (https://resend.com) als RESEND_API_KEY en CONTACT_TO zijn ingesteld.
// Zonder die instellingen (lokaal ontwikkelen) wordt de aanvraag alleen in de terminal getoond.
async function sendMail(v: ContactValues) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM ?? "Website <onboarding@resend.dev>";

  const text = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone || "-"}`,
    `Postal code: ${v.postcode || "-"}`,
    `Subject: ${v.subject}`,
    "",
    v.message,
  ].join("\n");

  if (!apiKey || !to) {
    // Live nooit een bedankmelding tonen terwijl de aanvraag nergens aankomt.
    if (process.env.NODE_ENV === "production") throw new Error("RESEND_API_KEY of CONTACT_TO ontbreekt");
    console.log("\n[contact] Nieuwe aanvraag (geen RESEND_API_KEY/CONTACT_TO ingesteld, dus niet gemaild):\n" + text + "\n");
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: v.email, subject: `Contact form: ${v.subject}`, text }),
  });
  if (!res.ok) throw new Error(`Resend antwoordde met ${res.status}: ${await res.text()}`);
}
