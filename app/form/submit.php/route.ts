import nodemailer from "nodemailer";

export const runtime = "nodejs";

const attempts = new Map<string, number[]>();
const success = "Thanks, we received your submission.";

function reply(status: number, message: string) {
  return Response.json(
    { ok: status === 200, message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 32768) return reply(413, "Submission is too large.");

  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return reply(403, "Invalid submission origin.");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(422, "Invalid form data.");
  }
  if (form.get("company_website")) return reply(200, success);

  const email = String(form.get("email") || "").trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(422, "Enter a valid email address.");
  }

  const formName = String(form.get("_form") || "Website form").trim();
  const page = String(form.get("_page") || "").trim();
  if (formName.length > 100 || page.length > 500) {
    return reply(422, "Invalid form data.");
  }

  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter(
    (time) => time > now - 15 * 60_000,
  );
  if (recent.length >= 5)
    return reply(429, "Too many submissions. Please try again later.");
  attempts.set(ip, [...recent, now]);

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
    SMTP_FROM,
    SMTP_FROM_NAME,
    SMTP_TO,
  } = process.env;
  if (!SMTP_USER || !SMTP_PASSWORD || !SMTP_FROM || !SMTP_TO) {
    return reply(503, "Email is not configured yet. Please try again later.");
  }

  const lines = [
    `Form: ${formName}`,
    `Page: ${page}`,
    `Submitted: ${new Date().toISOString()}`,
    "",
  ];
  for (const [key, value] of form.entries()) {
    if (
      key.startsWith("_") ||
      key === "company_website" ||
      typeof value !== "string"
    )
      continue;
    lines.push(`${key.replaceAll("_", " ")}: ${value.trim().slice(0, 5000)}`);
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST || "smtp.gmail.com",
      port: Number(SMTP_PORT || 465),
      secure: Number(SMTP_PORT || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });
    await transport.sendMail({
      from: { address: SMTP_FROM, name: SMTP_FROM_NAME || "The Designocracy" },
      to: SMTP_TO.split(",")
        .map((address) => address.trim())
        .filter(Boolean),
      replyTo: email,
      subject: `Website submission: ${formName}`,
      text: lines.join("\n"),
    });
    return reply(200, success);
  } catch (error) {
    console.error("Form mail delivery failed", error);
    return reply(
      502,
      "Your message could not be sent. Please try again shortly.",
    );
  }
}
