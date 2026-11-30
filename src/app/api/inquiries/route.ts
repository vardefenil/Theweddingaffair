import { NextResponse } from "next/server";

interface InquiryPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  weddingDate?: string;
  location?: string;
  eventType?: string;
  budget?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as InquiryPayload;
    const fullName = body.fullName?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const eventType = body.eventType?.trim() || "";
    const message = body.message?.trim() || "";

    if (!fullName || !email || !phone || !eventType || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in all required inquiry fields." },
        { status: 400 }
      );
    }

    const record = {
      full_name: fullName,
      email,
      phone,
      wedding_date: body.weddingDate?.trim() || null,
      location: body.location?.trim() || null,
      event_type: eventType,
      budget: body.budget?.trim() || null,
      message,
    };

    const channels: string[] = [];

    // 1. Store in Supabase (PostgreSQL) if configured
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseKey) {
      const sbRes = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(record),
      });
      if (!sbRes.ok) {
        console.error("Supabase insert failed:", sbRes.status, await sbRes.text());
      } else {
        channels.push("supabase");
      }
    }

    // 2. Send Email Notification via Resend if configured
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "The Wedding Affairs <onboarding@resend.dev>",
          to: ["theweddingaffairr@gmail.com"],
          reply_to: email,
          subject: `New Wedding Inquiry: ${fullName} — ${eventType}`,
          text: [
            `New Commission Inquiry — The Wedding Affairs`,
            `--------------------------------------------`,
            `Name: ${fullName}`,
            `Email: ${email}`,
            `Phone / WhatsApp: ${phone}`,
            `Date: ${record.wedding_date || "Not specified"}`,
            `Location: ${record.location || "Not specified"}`,
            `Event Type: ${eventType}`,
            `Estimated Budget: ${record.budget || "Not specified"}`,
            ``,
            `Story & Vision:`,
            message,
          ].join("\n"),
        }),
      });
      if (!emailRes.ok) {
        console.error("Resend email failed:", emailRes.status, await emailRes.text());
      } else {
        channels.push("email");
      }
    }

    return NextResponse.json({
      ok: true,
      saved: channels.length > 0,
      channels,
    });
  } catch (error) {
    console.error("Inquiry API error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process inquiry right now." },
      { status: 500 }
    );
  }
}
