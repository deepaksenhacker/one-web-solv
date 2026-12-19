import { NextResponse } from "next/server";
import { connectDB, hasDb } from "@/lib/mongodb";
import { Product } from "@/lib/models";
import { getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getProducts());
}

// Add or update a product. Send header  x-admin-key: <ADMIN_KEY>  and a JSON body with a unique "slug".
export async function POST(req) {
  if (!process.env.ADMIN_KEY || req.headers.get("x-admin-key") !== process.env.ADMIN_KEY) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }
  if (!hasDb()) return NextResponse.json({ error: "MONGODB_URI is not set" }, { status: 503 });
  try {
    const body = await req.json();
    if (!body.name || !body.slug) {
      return NextResponse.json({ error: "name and slug are required" }, { status: 400 });
    }
    await connectDB();
    const doc = await Product.findOneAndUpdate({ slug: body.slug }, body, {
      upsert: true,
      new: true,
      runValidators: true,
    });
    return NextResponse.json(doc, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
