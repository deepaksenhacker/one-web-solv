import mongoose from "mongoose";
import { products, testimonials } from "../lib/seed-data.mjs";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI in .env.local first.");
  process.exit(1);
}
await mongoose.connect(uri);
const loose = (name) => mongoose.model(name, new mongoose.Schema({}, { strict: false, timestamps: true }));
const Product = loose("Product");
const Testimonial = loose("Testimonial");

for (const p of products) await Product.updateOne({ slug: p.slug }, { $set: p }, { upsert: true });
for (const t of testimonials) {
  await Testimonial.updateOne({ name: t.name, company: t.company }, { $set: t }, { upsert: true });
}
console.log(`Seeded ${products.length} product(s) and ${testimonials.length} testimonial(s).`);
await mongoose.disconnect();
