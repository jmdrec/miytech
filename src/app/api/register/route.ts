import { NextRequest, NextResponse } from "next/server";
import {
  getMailchimpConfig,
  mailchimpAuthHeader,
  mailchimpMembersUrl,
} from "@/lib/mailchimp";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizePhone(value: string): string {
  return value.replace(/[\s()-]/g, "");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot protection.
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const { name, whatsappNumber, email, privacyConsent, whatsappConsent } =
      body;

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 },
      );
    }

    if (typeof whatsappNumber !== "string") {
      return NextResponse.json(
        { error: "Please enter your WhatsApp number." },
        { status: 400 },
      );
    }

    const phone = normalizePhone(whatsappNumber);

    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp number." },
        { status: 400 },
      );
    }

    if (
      typeof email !== "string" ||
      email.trim().length > 254 ||
      !emailPattern.test(email.trim())
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (privacyConsent !== true) {
      return NextResponse.json(
        { error: "Please accept the privacy policy to continue." },
        { status: 400 },
      );
    }

    if (typeof whatsappConsent !== "boolean") {
      return NextResponse.json(
        { error: "Please provide your WhatsApp contact preference." },
        { status: 400 },
      );
    }

    const mailchimp = getMailchimpConfig();

    if (!mailchimp) {
      console.error("Mailchimp environment configuration is missing.");

      return NextResponse.json(
        { error: "Registration service is not configured." },
        { status: 500 },
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    const mailchimpResponse = await fetch(
      mailchimpMembersUrl(mailchimp.serverPrefix, mailchimp.audienceId),
      {
        method: "POST",
        headers: {
          Authorization: mailchimpAuthHeader(mailchimp.apiKey),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: cleanEmail,

          // Store the contact without subscribing them to marketing.
          status: "transactional",

          merge_fields: {
            FNAME: cleanName,
            WHATSAPP: phone,
            PRIVACY: "Yes",
            WTCONSENT: whatsappConsent ? "Yes" : "No",
          },
        }),
      },
    );

    const result = await mailchimpResponse.json();

    if (!mailchimpResponse.ok) {
      if (
        mailchimpResponse.status === 400 &&
        (result.title === "Member Exists" ||
          result.detail?.toLowerCase().includes("already a list member"))
      ) {
        return NextResponse.json(
          { error: "This email address is already registered." },
          { status: 409 },
        );
      }

      console.error("Mailchimp registration error:", {
        status: mailchimpResponse.status,
        title: result.title,
        detail: result.detail,
      });

      return NextResponse.json(
        {
          error:
            "We could not complete your registration. Please try again later.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Registration completed successfully.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Student registration failed:", error);

    return NextResponse.json(
      {
        error:
          "We could not complete your registration right now. Please try again later.",
      },
      { status: 500 },
    );
  }
}
