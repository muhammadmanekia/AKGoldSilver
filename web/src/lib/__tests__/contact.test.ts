import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../app/api/contact/route";
import { validateContact } from "../contact";
import { formServiceOptions, locations } from "../site";

const valid = {
  name: "Jane",
  phone: "555-1234",
  email: "jane@example.com",
  service: formServiceOptions[0],
  location: locations[0].name,
  date: "",
  time: "",
  description: "Hello",
};

const req = (body: string) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

describe("validateContact", () => {
  it("accepts a valid payload and trims", () => {
    const r = validateContact({ ...valid, name: "  Jane  ", extra: "x" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.name).toBe("Jane");
  });

  it.each(["name", "phone", "email", "service", "location"])("rejects missing %s", (key) => {
    expect(validateContact({ ...valid, [key]: "" }).ok).toBe(false);
    const rest: Record<string, string> = { ...valid };
    delete rest[key];
    expect(validateContact(rest).ok).toBe(false);
  });

  it("rejects unknown service", () => {
    expect(validateContact({ ...valid, service: "Nope" }).ok).toBe(false);
  });

  it("rejects unknown location", () => {
    expect(validateContact({ ...valid, location: "Nope" }).ok).toBe(false);
  });

  it("rejects bad email", () => {
    expect(validateContact({ ...valid, email: "not-an-email" }).ok).toBe(false);
  });

  it("rejects over-length fields", () => {
    expect(validateContact({ ...valid, name: "a".repeat(201) }).ok).toBe(false);
    expect(validateContact({ ...valid, description: "a".repeat(5001) }).ok).toBe(false);
    expect(validateContact({ ...valid, description: "a".repeat(5000) }).ok).toBe(true);
  });

  it("rejects non-object bodies", () => {
    for (const b of [null, "x", 5, []]) expect(validateContact(b).ok).toBe(false);
  });
});

describe("POST /api/contact", () => {
  afterEach(() => vi.restoreAllMocks());

  it("returns 400 for non-JSON body", async () => {
    expect((await POST(req("not json"))).status).toBe(400);
  });

  it("returns 400 for non-object JSON", async () => {
    expect((await POST(req("[1]"))).status).toBe(400);
  });

  it("returns 200 and logs once without RESEND_API_KEY", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const res = await POST(req(JSON.stringify(valid)));
    expect(res.status).toBe(200);
    expect(log).toHaveBeenCalledTimes(1);
    vi.unstubAllEnvs();
  });

  it("returns 502 and logs without PII when RESEND_API_KEY is missing in production", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("NODE_ENV", "production");
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await POST(req(JSON.stringify(valid)));
    expect(res.status).toBe(502);
    expect(log).not.toHaveBeenCalled();
    expect(err).toHaveBeenCalledWith("[contact] RESEND_API_KEY not set");
    expect(JSON.stringify(err.mock.calls)).not.toContain(valid.email);
    vi.unstubAllEnvs();
  });
});
