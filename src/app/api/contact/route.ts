import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  service?: string;
  budget?: string;
  language?: string;
  email?: string;
  message?: string;
  consent?: boolean;
  companyWebsite?: string;
}

/**
 * Handles CoziNexa project inquiry submissions.
 * Delivers lead notifications via Resend REST API with optional webhook forwarding.
 */
export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam trap: silently succeed for bots without sending alerts
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Inquiry received by CoziNexa.",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const budget = typeof body.budget === "string" ? body.budget.trim() : "";
  const language =
    typeof body.language === "string" && body.language.trim()
      ? body.language.trim()
      : "English";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consent = Boolean(body.consent);

  if (!name || !phone || !service || !budget) {
    return NextResponse.json(
      { ok: false, error: "Name, phone, service, and budget are required." },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toISOString();
  const lead = {
    submittedAt,
    name,
    phone,
    service,
    budget,
    language,
    email: email || null,
    message: message || null,
    consent,
  };

  // 1. Required Resend email delivery to cozinexa@gmail.com
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "cozinexa@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "CoziNexa Leads <onboarding@resend.dev>";

  if (!resendKey) {
    console.error("[CoziNexa Contact] Email delivery unavailable: missing configuration", {
      submittedAt,
    });
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery service is temporarily unavailable. Please send directly via WhatsApp.",
      },
      { status: 503 }
    );
  }

  let emailRes: Response;
  try {
    emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New CoziNexa Lead: ${name} (${service})`,
        html: `
            <h2>New Project Inquiry — CoziNexa</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Service:</strong> ${escapeHtml(service)}</p>
            <p><strong>Budget:</strong> ${escapeHtml(budget)}</p>
            <p><strong>Language:</strong> ${escapeHtml(language)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email || "Not provided")}</p>
            <p><strong>Message:</strong> ${escapeHtml(message || "Not provided")}</p>
          `,
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    if (isTimeoutError(err)) {
      console.error("[CoziNexa Contact] Resend delivery timed out", {
        submittedAt,
      });
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery timed out. Please send directly via WhatsApp.",
        },
        { status: 504 }
      );
    }

    console.error("[CoziNexa Contact] Resend network error", {
      submittedAt,
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return NextResponse.json(
      {
        ok: false,
        error:
          "Could not deliver your inquiry right now. Please send directly via WhatsApp.",
      },
      { status: 502 }
    );
  }

  if (!emailRes.ok) {
    console.error("[CoziNexa Contact] Resend rejected delivery", {
      submittedAt,
      status: emailRes.status,
    });
    return NextResponse.json(
      {
        ok: false,
        error:
          "Could not deliver your inquiry right now. Please send directly via WhatsApp.",
      },
      { status: 502 }
    );
  }

  const resendData = (await emailRes.json().catch(() => null)) as {
    id?: string;
  } | null;

  // 2. Optional webhook forwarding (Zapier, Make, n8n, Google Apps Script, CRM)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(5_000),
      });
      if (!webhookRes.ok) {
        console.warn("[CoziNexa Contact] Webhook forwarding returned non-ok status", {
          submittedAt,
          status: webhookRes.status,
        });
      }
    } catch (err) {
      console.warn("[CoziNexa Contact] Webhook forwarding failed", {
        submittedAt,
        errorName: err instanceof Error ? err.name : "UnknownError",
      });
    }
  }

  console.info("[CoziNexa Contact] Inquiry delivered", {
    submittedAt,
    resendStatus: emailRes.status,
    emailId: resendData?.id ?? null,
  });

  return NextResponse.json({
    ok: true,
    message: "Inquiry received by CoziNexa.",
  });
}

function isTimeoutError(err: unknown): boolean {
  return (
    err instanceof Error &&
    (err.name === "TimeoutError" || err.name === "AbortError")
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
