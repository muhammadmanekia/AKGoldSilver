"use client";

import { useState, type FormEvent } from "react";
import { contactSection, formFields, formServiceOptions, locations } from "@/lib/site";

const input =
  "h-10 w-full rounded-card border border-line bg-white px-2.5 text-[16px] text-black placeholder:text-black/70";
const label = "mb-1 block text-[14px] text-ink";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error("request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="py-8 text-center text-ink">
        <p className="text-[18px] font-medium">{contactSection.success.title}</p>
        <p className="mt-1 text-ink-muted">{contactSection.success.text}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" type="text" aria-label={formFields.name.label} placeholder={formFields.name.placeholder} className={input} />
        <input name="phone" type="tel" aria-label={formFields.phone.label} placeholder={formFields.phone.placeholder} className={input} />
      </div>
      <input name="email" type="email" aria-label={formFields.email.label} placeholder={formFields.email.placeholder} className={input} />
      <select name="service" required defaultValue="" aria-label={formFields.service.label} className={input}>
        <option value="" disabled>
          {formFields.service.placeholder}
        </option>
        {formServiceOptions.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <select name="location" required defaultValue="" aria-label={formFields.location.label} className={input}>
        <option value="" disabled>
          {formFields.location.placeholder}
        </option>
        {locations.map((l) => (
          <option key={l.name} value={l.name}>
            {l.name}
          </option>
        ))}
      </select>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="appt-date" className={label}>
            {formFields.date.label}
          </label>
          <input id="appt-date" name="date" type="date" className={input} />
        </div>
        <div>
          <label htmlFor="appt-time" className={label}>
            {formFields.time.label}
          </label>
          <input id="appt-time" name="time" type="time" className={input} />
        </div>
      </div>
      <textarea
        name="description"
        aria-label={formFields.description.label}
        placeholder={formFields.description.placeholder}
        rows={4}
        className="w-full rounded-card border border-line bg-white p-2.5 text-[16px] text-black placeholder:text-black/70"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-[41px] w-full cursor-pointer rounded-card bg-gold text-[16px] font-medium text-dark-text disabled:opacity-70"
      >
        {contactSection.submitLabel}
      </button>
      {status === "error" && (
        <div role="alert" className="text-center text-[14px] text-ink">
          <p className="font-medium">{contactSection.error.title}</p>
          <p className="text-ink-muted">{contactSection.error.text}</p>
        </div>
      )}
      <p className="text-center text-[13px] text-ink-muted">{contactSection.privacy}</p>
    </form>
  );
}
