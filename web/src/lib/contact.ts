import { Resend } from "resend";
import { contact, formServiceOptions, locations, siteName } from "./site";

export type ContactInput = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  date: string;
  time: string;
  description: string;
};

export type ValidationResult = { ok: true; data: ContactInput } | { ok: false; error: string };

const MAX = 200;
const MAX_DESCRIPTION = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const required = ["name", "phone", "email", "service", "location"] as const;
const optional = ["date", "time"] as const;

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, error: "Invalid request body" };
  }
  const raw = body as Record<string, unknown>;
  const data: ContactInput = {
    name: str(raw.name),
    phone: str(raw.phone),
    email: str(raw.email),
    service: str(raw.service),
    location: str(raw.location),
    date: str(raw.date),
    time: str(raw.time),
    description: str(raw.description),
  };

  for (const key of required) {
    if (!data[key]) return { ok: false, error: `Missing field: ${key}` };
  }
  for (const key of [...required, ...optional]) {
    if (data[key].length > MAX) return { ok: false, error: `Field too long: ${key}` };
  }
  if (data.description.length > MAX_DESCRIPTION) return { ok: false, error: "Field too long: description" };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Invalid email" };
  if (!(formServiceOptions as readonly string[]).includes(data.service)) {
    return { ok: false, error: "Invalid service" };
  }
  if (!locations.some((l) => l.name === data.location)) {
    return { ok: false, error: "Invalid location" };
  }
  return { ok: true, data };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Sends the submission via Resend; with no RESEND_API_KEY logs it instead (throws in production). Throws on send failure. */
export async function sendContact(data: ContactInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] RESEND_API_KEY not set");
      throw new Error("Email not configured");
    }
    console.log("[contact] RESEND_API_KEY not set; submission:", data);
    return;
  }

  // validateContact guarantees the name matches a location
  const shop = locations.find((l) => l.name === data.location)!;
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Service", data.service],
    ["Location", `${shop.street}, ${shop.cityStateZip}`],
    ["Preferred date", data.date],
    ["Preferred time", data.time],
    ["Description", data.description],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = rows
    .map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v).replace(/\n/g, "<br>")}</p>`)
    .join("");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM || "onboarding@resend.dev",
    to: process.env.CONTACT_TO || contact.email,
    replyTo: data.email,
    subject: `${siteName}: new inquiry from ${data.name.replace(/[\r\n]+/g, " ")}`,
    text,
    html,
  });
  if (error) {
    console.error(`[contact] Resend error: ${error.name}: ${error.message}`);
    throw new Error("Email send failed");
  }
}
