import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { escapeHtml, sanitizeText } from "@/lib/sanitize";
import { registrationSchema } from "@/lib/validation";
import type { RegistrationFormData } from "@/types/registration";

export const runtime = "nodejs";

function getMailConfig() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, ADMIN_EMAIL } =
    process.env;

  if (!EMAIL_HOST || !EMAIL_PORT || !EMAIL_USER || !EMAIL_PASS || !ADMIN_EMAIL) {
    throw new Error("Email service is not configured.");
  }

  const port = Number.parseInt(EMAIL_PORT, 10);

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error("Email service port is invalid.");
  }

  return {
    host: EMAIL_HOST,
    port,
    user: EMAIL_USER,
    pass: EMAIL_PASS,
    adminEmail: ADMIN_EMAIL,
  };
}

function normalizePayload(payload: unknown) {
  const input = payload as Partial<Record<keyof RegistrationFormData, unknown>>;

  return {
    fullName: sanitizeText(input.fullName),
    dateOfBirth: sanitizeText(input.dateOfBirth),
    state: sanitizeText(input.state),
    occupation: sanitizeText(input.occupation),
    ssn: sanitizeText(input.ssn),
    email: sanitizeText(input.email).toLowerCase(),
    phone: sanitizeText(input.phone),
    amount: input.amount,
    voucherCode: sanitizeText(input.voucherCode),
    voucherType: sanitizeText(input.voucherType),
  };
}

function buildRegistrationEmail(data: RegistrationFormData) {
  const rows: Array<[string, string]> = [
    ["Full Name", data.fullName],
    ["Date of Birth", data.dateOfBirth],
    ["State", data.state],
    ["Occupation", data.occupation],
    ["SSN", data.ssn],
    ["Email Address", data.email],
    ["Phone Number", data.phone],
    ["Amount", new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(data.amount)],
    ["Voucher Code", data.voucherCode],
    ["Voucher Type", data.voucherType],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <th style="width: 38%; padding: 12px 14px; text-align: left; color: #334155; background: #f8fafc; border-bottom: 1px solid #e2e8f0;">${escapeHtml(label)}</th>
          <td style="padding: 12px 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(value)}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <!doctype html>
    <html lang="en">
      <body style="margin: 0; padding: 0; background: #f1f5f9; font-family: Arial, sans-serif;">
        <div style="max-width: 680px; margin: 0 auto; padding: 32px 16px;">
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background: #047857; padding: 24px;">
              <h1 style="margin: 0; color: #ffffff; font-size: 22px; line-height: 1.3;">New Riley Green Registration</h1>
            </div>
            <div style="padding: 24px;">
              <table role="presentation" style="width: 100%; border-collapse: collapse; border: 1px solid #e2e8f0;">
                ${tableRows}
              </table>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = registrationSchema.safeParse(normalizePayload(payload));

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Please check the form and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const config = getMailConfig();
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.port === 465,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    });

    await transporter.sendMail({
      from: `"Riley Green Registration" <${config.user}>`,
      to: config.adminEmail,
      replyTo: parsed.data.email,
      subject: "New Riley Green Registration",
      html: buildRegistrationEmail(parsed.data),
    });

    return NextResponse.json({ message: "Registration submitted." });
  } catch (error) {
    console.error("Registration submission failed:", error);

    return NextResponse.json(
      { message: "Unable to submit registration right now." },
      { status: 500 },
    );
  }
}
