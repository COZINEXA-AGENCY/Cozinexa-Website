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
 * Supports optional Resend email delivery and webhook forwarding via env vars.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot spam trap: silently succeed for bots without sending alerts
    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Inquiry received by CoziNexa.",
      });
    }

    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const service = body.service?.trim();
    const budget = body.budget?.trim();
    const language = body.language?.trim() || "English";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";
    const consent = Boolean(body.consent);

    if (!name || !phone || !service || !budget) {
      return NextResponse.json(
        { ok: false, error: "Name, phone, service, and budget are required." },
        { status: 400 }
      );
    }

    const lead = {
      submittedAt: new Date().toISOString(),
      name,
      phone,
      service,
      budget,
      language,
      email: email || null,
      message: message || null,
      consent,
    };

    // 1. Optional Resend email delivery to cozinexa@gmail.com
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "cozinexa@gmail.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "CoziNexa Leads <onboarding@resend.dev>";

    if (resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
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
      });

      if (!emailRes.ok) {
        console.error("[CoziNexa Lead] Resend delivery failed:", await emailRes.text());
      }
    }

    // 2. Optional webhook forwarding (Zapier, Make, n8n, Google Apps Script, CRM)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      }).catch((err) => {
        console.error("[CoziNexa Lead] Webhook forwarding failed:", err);
      });
    }

    console.info("[CoziNexa Lead]", lead);

    return NextResponse.json({
      ok: true,
      message: "Inquiry received by CoziNexa.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
