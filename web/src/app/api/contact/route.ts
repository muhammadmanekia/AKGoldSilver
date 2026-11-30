import { sendContact, validateContact } from "../../../lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return Response.json({ ok: false, error: result.error }, { status: 400 });
  }

  try {
    await sendContact(result.data);
  } catch (err) {
    console.error(`[contact] send failed: ${err instanceof Error ? `${err.name}: ${err.message}` : "unknown error"}`);
    return Response.json({ ok: false, error: "Could not send message" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
