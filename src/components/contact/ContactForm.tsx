"use client";
import { useState, type FormEvent } from "react";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { limits, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";

type ErrorCode = "origin" | "type" | "rate" | "large" | "json" | "fast" | "invalid" | "unconfigured" | "refused" | "unreachable" | "network" | "unknown";
type Status = { type: "idle" | "sending" | "success" } | { type: "error"; code: ErrorCode };

const fields: { name: keyof ContactInput; type?: string; autoComplete?: string; dir?: "ltr" | "auto" }[] = [
  { name: "name", autoComplete: "name", dir: "auto" },
  { name: "email", type: "email", autoComplete: "email", dir: "ltr" },
  { name: "subject", dir: "auto" },
  { name: "message", dir: "auto" },
];

export function ContactForm() {
  const { t } = useI18n();
  const c = t.contact;
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [startedAt, setStartedAt] = useState(0);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const { data, errors } = validateContact(values);
    setErrors(errors);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus({ type: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: values.website, elapsed: Date.now() - startedAt }),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: ErrorCode; errors?: ContactErrors };
      if (!response.ok) {
        setErrors(result.errors ?? {});
        setStatus({ type: "error", code: result.error && result.error in c.errors ? result.error : "unknown" });
        return;
      }
      form.reset();
      setStatus({ type: "success" });
    } catch {
      setStatus({ type: "error", code: "network" });
    }
  }

  return (
    <form noValidate onSubmit={submit} onFocus={() => setStartedAt((t) => t || Date.now())} className="panel space-y-4">
      <p className="label">{c.form}</p>
      {fields.map((f) => {
        const props = {
          id: f.name,
          name: f.name,
          className: "field mt-1",
          required: true,
          dir: f.dir,
          maxLength: limits[f.name][1],
          "aria-invalid": !!errors[f.name],
          "aria-describedby": errors[f.name] ? `${f.name}-error` : undefined,
        };
        return (
          <div key={f.name}>
            <label htmlFor={f.name} className="font-mono text-xs uppercase tracking-widest text-mist">{c[f.name]}</label>
            {f.name === "message" ? <textarea rows={6} {...props} /> : <input type={f.type ?? "text"} autoComplete={f.autoComplete} {...props} />}
            {errors[f.name] && <p id={`${f.name}-error`} className="mt-1 text-xs text-signal">{format(c.fieldErrors[errors[f.name]!], { n: limits[f.name][errors[f.name] === "max" ? 1 : 0] })}</p>}
          </div>
        );
      })}
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden="true" className="absolute -start-[9999px] size-px overflow-hidden">
        <label>{c.website}<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status.type === "sending"}>
        {status.type === "sending" ? c.sending : c.send}
      </button>
      <p role="status" className={`text-sm empty:hidden ${status.type === "success" ? "text-cyan" : "text-signal"}`}>
        {status.type === "success" ? c.success : status.type === "error" ? c.errors[status.code] : ""}
      </p>
    </form>
  );
}
