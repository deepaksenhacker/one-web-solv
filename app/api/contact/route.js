import { NextResponse } from "next/server";
import { connectDB, hasDb } from "@/lib/mongodb";
import { ContactMessage } from "@/lib/models";

export const dynamic = "force-dynamic";

export async function POST(req) {
  if (!hasDb()) {
    return NextResponse.json(
      { error: "The form is offline right now. Please use WhatsApp or call us." },
      { status: 503 }
    );
  }
  try {
    const b = await req.json();
    const name = String(b.name || "").trim().slice(0, 80);
    const message = String(b.message || "").trim().slice(0, 2000);
    const phone = String(b.phone || "").trim().slice(0, 20);
    const email = String(b.email || "").trim().slice(0, 120);
    if (!name || message.length < 5 || (!phone && !email)) {
      return NextResponse.json(
        { error: "Add your name, a phone number or email, and a short message." },
        { status: 400 }
      );
    }
    await connectDB();
    await ContactMessage.create({
      name,
      phone,
      email,
      message,
      service: String(b.service || "").slice(0, 60),
      budget: String(b.budget || "").slice(0, 60),
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Could not send. Please try again." }, { status: 500 });
  }
}
