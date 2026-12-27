export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Codes, so that each language can word its own message. */
export type FieldError = "min" | "max" | "lines" | "email";
export type ContactErrors = Partial<Record<keyof ContactInput, FieldError>>;

export const limits = { name: [2, 80], email: [5, 120], subject: [3, 120], message: [10, 3000] } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the form and the API route, so both apply the same rules. */
export function validateContact(raw: unknown): { data: ContactInput; errors: ContactErrors } {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const data = { name: "", email: "", subject: "", message: "" };
  const errors: ContactErrors = {};
  for (const key of Object.keys(limits) as (keyof ContactInput)[]) {
    const value = typeof source[key] === "string" ? (source[key] as string).trim() : "";
    const [min, max] = limits[key];
    data[key] = value;
    if (value.length < min) errors[key] = "min";
    else if (value.length > max) errors[key] = "max";
    else if (key !== "message" && /[\r\n]/.test(value)) errors[key] = "lines";
  }
  if (!errors.email && !EMAIL.test(data.email)) errors.email = "email";
  return { data, errors };
}
