import { Resend } from "resend";
import { isValidEmail } from "@/lib/email";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY manquant");
    return Response.json({ error: "not_configured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return Response.json({ error: "invalid_body" }, { status: 400 });
  }

  const { email, _gotcha } = body as { email?: unknown; _gotcha?: unknown };

  // Honeypot rempli = bot : on répond OK sans rien envoyer.
  if (typeof _gotcha === "string" && _gotcha.length > 0) {
    return Response.json({ ok: true });
  }

  if (typeof email !== "string" || !isValidEmail(email)) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }

  const from = process.env.WAITLIST_FROM_EMAIL;
  const to = process.env.WAITLIST_TO_EMAIL;

  if (!from || !to) {
    console.error("WAITLIST_FROM_EMAIL ou WAITLIST_TO_EMAIL manquant");
    return Response.json({ error: "not_configured" }, { status: 500 });
  }

  const address = email.trim();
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
