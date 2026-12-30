import { NextResponse } from "next/server";

interface ContactPayload {
  type?: string;
  name?: string;
  email?: string;
  organisation?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot field for basic anti-spam
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent drop if bot fills hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Thank you. Your submission has been received." });
    }

    const formType = body.type === "career" ? "career" : "enquiry";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: "Please enter a valid full name (2–120 characters)." }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (subject.length < 3 || subject.length > 160) {
      return NextResponse.json({ error: "Please provide a clear subject or role interest." }, { status: 400 });
    }
    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json({ error: "Message must be between 10 and 2000 characters." }, { status: 400 });
    }

    // Production integration point: forward to CMS/CRM or transactional email service.
    return NextResponse.json({
      ok: true,
      referenceId: `TGF-${formType.toUpperCase()}-2026`,
      message:
        formType === "career"
          ? "Thank you for your interest in joining Trust Group Foundation. Our People & Programmes team will review your note."
          : "Thank you for contacting Trust Group Foundation. Our team will respond within 2–3 working days.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
