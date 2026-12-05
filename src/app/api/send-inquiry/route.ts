import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  validateContactForm,
  validateRfqForm,
  type ContactFormState,
  type RfqFormState,
} from "@/lib/formValidation";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripHeaderBreaks(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}

function buildEmailRowsHtml(rows: [string, string][]): string {
  return rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 14px;border:1px solid #DFE2EA;background:#F3F5F7;font-weight:600;color:#12304A;width:220px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #DFE2EA;color:#17212B;white-space:pre-wrap;">${escapeHtml(value || "—")}</td>
        </tr>`
    )
    .join("");
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const formType = record.formType;

  if (formType !== "contact" && formType !== "rfq") {
    return NextResponse.json({ error: "Unsupported form type." }, { status: 400 });
  }

  let referenceId = "";
  let emailSubject = "";
  let replyTo = "";
  let rows: [string, string][] = [];

  if (formType === "contact") {
    const data: ContactFormState = {
      fullName: String(record.fullName ?? ""),
      company: String(record.company ?? ""),
      email: String(record.email ?? ""),
      phone: String(record.phone ?? ""),
      subject: String(record.subject ?? ""),
      message: String(record.message ?? ""),
    };

    const errors = validateContactForm(data);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
    }

    referenceId = `NK-INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    replyTo = stripHeaderBreaks(data.email);
    emailSubject = stripHeaderBreaks(
      `[${referenceId}] Website Inquiry: ${data.subject} — ${data.company}`
    );
    rows = [
      ["Reference ID", referenceId],
      ["Form Type", "Contact Inquiry"],
      ["Full Name", data.fullName.trim()],
      ["Company / Organization", data.company.trim()],
      ["Email", data.email.trim()],
      ["Phone Number", data.phone.trim() || "Not provided"],
      ["Product / Service Inquiry", data.subject.trim()],
      ["Requirement Details", data.message.trim()],
    ];
  } else {
    const data: RfqFormState = {
      selectedItem: String(record.selectedItem ?? ""),
      rating: String(record.rating ?? ""),
      voltageClass: String(record.voltageClass ?? ""),
      windingMaterial: String(record.windingMaterial ?? ""),
      quantity: String(record.quantity ?? ""),
      company: String(record.company ?? ""),
      contactName: String(record.contactName ?? ""),
      email: String(record.email ?? ""),
      phone: String(record.phone ?? ""),
      notes: String(record.notes ?? ""),
    };

    const errors = validateRfqForm(data);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
    }

    referenceId = `NK-RFQ-${Math.floor(1000 + Math.random() * 9000)}`;
    replyTo = stripHeaderBreaks(data.email);
    emailSubject = stripHeaderBreaks(
      `[${referenceId}] New RFQ: ${data.quantity.trim()}x ${data.selectedItem} — ${data.company}`
    );
    rows = [
      ["RFQ Reference", referenceId],
      ["Form Type", "Request for Quotation (RFQ)"],
      ["Product / Service", data.selectedItem.trim()],
      ["Capacity / Current Rating", data.rating.trim()],
      ["Voltage Class", data.voltageClass.trim()],
      ["Winding / Protection Preference", data.windingMaterial.trim() || "Not specified"],
      ["Quantity", data.quantity.trim()],
      ["Company / Organization", data.company.trim()],
      ["Contact Name", data.contactName.trim()],
      ["Email", data.email.trim()],
      ["Phone Number", data.phone.trim()],
      ["Additional Technical Notes", data.notes.trim() || "None"],
    ];
  }

  const supportEmail = process.env.SUPPORT_EMAIL?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpSecure = (process.env.SMTP_SECURE ?? (smtpPort === 465 ? "true" : "false")) === "true";
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;

  if (!supportEmail || !smtpHost || !smtpUser || !smtpPass) {
    return NextResponse.json(
      {
        error:
          "Email forwarding is not configured yet. Please set SUPPORT_EMAIL, SMTP_HOST, SMTP_USER, and SMTP_PASS in .env and restart the server.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const plainText = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:680px;margin:0 auto;color:#17212B;">
        <div style="background:#12304A;color:#FFFFFF;padding:18px 24px;border-bottom:4px solid #F47B20;">
          <h2 style="margin:0;font-size:18px;">Nakshatra Transformers &amp; Switchgears Pvt. Ltd.</h2>
          <p style="margin:4px 0 0;font-size:13px;color:#E9F1FF;">Automated Website Form Submission (${escapeHtml(referenceId)})</p>
        </div>
        <div style="padding:20px 0;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${buildEmailRowsHtml(rows)}
          </table>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: smtpFrom,
      to: supportEmail,
      replyTo,
      subject: emailSubject,
      text: plainText,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true, referenceId });
  } catch (err) {
    console.error("Failed to send inquiry email:", err);
    return NextResponse.json(
      { error: "Unable to send your email right now. Please verify SMTP settings or try again later." },
      { status: 502 }
    );
  }
}
