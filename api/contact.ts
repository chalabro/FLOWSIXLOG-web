const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX_PER_IP = 5;

const ipHits = new Map<string, number[]>();

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (ipHits.get(ip) ?? []).filter(t => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_MAX_PER_IP) {
    ipHits.set(ip, list);
    return true;
  }
  list.push(now);
  ipHits.set(ip, list);
  return false;
}

export async function POST(req: Request): Promise<Response> {
  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: silently succeed to avoid tipping off bots
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return json({ ok: true });
  }

  // Basic bot timing check (< 1.2s after page load)
  if (typeof payload.elapsedMs === "number" && payload.elapsedMs < 1200) {
    return json({ ok: false, error: "Please take a moment before sending." }, 429);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const company = typeof payload.company === "string" ? payload.company.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    return json({ ok: false, error: "Name, e-mail, and message are required." }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: "Please enter a valid e-mail address." }, 400);
  }
  if (name.length > 100 || company.length > 120 || email.length > 160 || message.length > 2000) {
    return json({ ok: false, error: "Message is too long." }, 400);
  }

  if (isRateLimited(clientIp(req))) {
    return json(
      { ok: false, error: "Too many messages sent recently. Please e-mail request@flowsixlog.com directly." },
      429
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json(
      { ok: false, error: "Form delivery is not connected yet — please write directly to request@flowsixlog.com." },
      503
    );
  }

  const from = process.env.MAIL_FROM || "FLOWSIXLOG <login@send.flowsixlog.com>";
  const to = process.env.CONTACT_TO || "request@flowsixlog.com";

  const subject = company
    ? `flowsixlog.com — ${name} (${company})`
    : `flowsixlog.com — ${name}`;

  const text = [
    `From: ${name}${company ? ` (${company})` : ""}`,
    `E-mail: ${email}`,
    "",
    message
  ].join("\n");

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text
      })
    });

    if (!resendRes.ok) {
      return json(
        { ok: false, error: "Could not deliver right now — please write directly to request@flowsixlog.com." },
        502
      );
    }

    return json({ ok: true });
  } catch {
    return json(
      { ok: false, error: "Could not deliver right now — please write directly to request@flowsixlog.com." },
      502
    );
  }
}
