import { NextResponse } from "next/server";
import { connectDB, hasDb } from "@/lib/mongodb";
import { Testimonial } from "@/lib/models";
import { getTestimonials } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getTestimonials());
}

// Public submissions are saved as pending. Set approved: true in MongoDB to publish one.
export async function POST(req) {
  if (!hasDb()) {
    return NextResponse.json({ error: "Database is not connected yet." }, { status: 503 });
  }
  try {
    const b = await req.json();
    const name = String(b.name || "").trim().slice(0, 80);
    const quote = String(b.quote || "").trim().slice(0, 600);
    if (!name || quote.length < 10) {
      return NextResponse.json({ error: "Add your name and a few words about the work." }, { status: 400 });
    }
    await connectDB();
    await Testimonial.create({
      name,
      quote,
      company: String(b.company || "").slice(0, 100),
      role: String(b.role || "").slice(0, 60),
      rating: Math.min(5, Math.max(1, Number(b.rating) || 5)),
      approved: false,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500 });
  }
}
