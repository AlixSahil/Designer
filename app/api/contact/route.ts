import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Sends contact-form submissions through Resend when RESEND_API_KEY and
 * CONTACT_TO_EMAIL are set. Otherwise it answers 501 and the client falls back to mailto.
 */
export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ error: "Email service not configured" }, { status: 501 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 422 });
  const d = parsed.data;
  if (d.company) return NextResponse.json({ ok: true }); // bot

  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
  const html = `<h2>New project enquiry</h2>
<p><b>Name:</b> ${esc(d.name)}<br/><b>Email:</b> ${esc(d.email)}<br/><b>Type:</b> ${esc(d.projectType)}<br/><b>Budget:</b> ${esc(d.budget || "n/a")}</p>
<p>${esc(d.message).replace(/\n/g, "<br/>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: d.email,
      subject: `New enquiry: ${d.projectType} from ${d.name}`,
      html,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
