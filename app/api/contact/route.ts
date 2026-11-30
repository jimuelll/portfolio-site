import { NextResponse } from "next/server";
import { redis } from "../../lib/redis";

const TO = "untalanjimueljean@gmail.com";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The contact form's mail drop: sends the visitor's note to the inbox through Resend, with their address as reply-to.
 * Needs RESEND_API_KEY; without it the form says so and points at the plain mailto link.
 */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "offline" }, { status: 503 });

  const body = await request.json().catch(() => null);
  // Honeypot: a field people never see, so only bots fill it. Pretend it worked.
  if (body?.website) return NextResponse.json({ ok: true });
  const name = String(body?.name ?? "").trim().slice(0, 80);
  const email = String(body?.email ?? "").trim().slice(0, 200);
  const message = String(body?.message ?? "").trim().slice(0, 4000);
  if (!name || !EMAIL.test(email) || !message) return NextResponse.json({ error: "invalid" }, { status: 400 });

  // A few notes per address an hour, so the form can't be used to flood the inbox.
  if (redis) {
    const k = `contact:${request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local"}`;
    const n = await redis.incr(k).catch(() => 0);
    if (n === 1) await redis.expire(k, 3600).catch(() => {});
    if (n > 5) return NextResponse.json({ error: "slow down" }, { status: 429 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // onboarding@resend.dev only delivers to the Resend account's own address; set CONTACT_FROM once a domain is verified.
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: TO,
      reply_to: email,
      subject: `portfolio · ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    }),
  }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ error: "send failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
