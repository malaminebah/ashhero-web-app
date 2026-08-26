import { Resend } from "resend";
import { isValidEmail } from "@/lib/email";
import { allowRequest, clientIp } from "@/lib/rate-limit";

const MAX_BODY = 2048;

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) {
    return Response.json({ error: "payload_too_large" }, { status: 413 });
  }

  const ip = clientIp(request);
  if (!allowRequest(`ip:${ip}`) || !allowRequest(`burst:${ip}`, 2, 10_000)) {
    return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": "60" } });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY manquant");
    return Response.json({ error: "not_configured" }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "invalid_body" }, { status: 400 });
  }

  const { email, _gotcha } = body as { email?: unknown; _gotcha?: unknown };

  if (typeof _gotcha === "string" && _gotcha.length > 0) {
    return Response.json({ ok: true });
  }

  if (typeof email !== "string" || email.length > 254 || !isValidEmail(email)) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }

  const address = email.trim().toLowerCase();
  if (!allowRequest(`email:${address}`, 1, 10 * 60 * 1000)) {
    return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": "600" } });
  }

  const from = process.env.WAITLIST_FROM_EMAIL;
  const to = process.env.WAITLIST_TO_EMAIL;
  if (!from || !to) {
    console.error("WAITLIST_FROM_EMAIL ou WAITLIST_TO_EMAIL manquant");
    return Response.json({ error: "not_configured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: address,
    subject: `Nouvelle inscription waitlist — ${address}`,
    text: `Nouvelle inscription à la waitlist.\n\nEmail : ${address}\nDate : ${new Date().toISOString()}`,
  });

  if (error) {
    console.error("Envoi Resend échoué", error);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
