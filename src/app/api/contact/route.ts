import nodemailer from "nodemailer";
import type { Dictionary } from "@/i18n";
import { validateContact } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rate-limit";

const allow = createRateLimiter(5, 10 * 60 * 1000);
const fail = (error: keyof Dictionary["contact"]["errors"], status: number, extra?: object) => Response.json({ error, ...extra }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  // Behind a tunnel the public name may arrive in x-forwarded-host.
  const hosts = [request.headers.get("host"), request.headers.get("x-forwarded-host")];
  if (origin && !hosts.includes(URL.parse(origin)?.host ?? "")) return fail("origin", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("type", 415);
  const ip = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
  if (!allow(ip)) return fail("rate", 429);

  const text = await request.text();
  if (text.length > 20_000) return fail("large", 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text) ?? {};
  } catch {
    return fail("json", 400);
  }

  // Filled honeypot: answer like a success so the bot learns nothing.
  if (body.website) return Response.json({ ok: true });
  if (typeof body.elapsed !== "number" || body.elapsed < 2000) return fail("fast", 400);

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length) return fail("invalid", 422, { errors });

  const user = process.env.GMAIL_USER;
  // Google shows app passwords in groups of four; the spaces are not part of them.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) return fail("unconfigured", 503);

  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user, pass }, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000 });
    await transport.sendMail({
      from: { name: "CIRCUIT.OS", address: user },
      to: process.env.CONTACT_TO_EMAIL || user,
      replyTo: { name: data.name, address: data.email },
      subject: `[CIRCUIT.OS] ${data.subject}`,
      text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
    });
  } catch (error) {
    // Log the error code only: the full object can carry addresses.
    const code = (error as { code?: string }).code ?? "unknown";
    console.error("Contact delivery failed:", code);
    return code === "EAUTH" || code === "EENVELOPE" ? fail("refused", 502) : fail("unreachable", 502);
  }
  return Response.json({ ok: true });
}
