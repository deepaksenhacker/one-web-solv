import { connectDB, hasDb } from "@/lib/mongodb";
import { Product, Testimonial } from "@/lib/models";
import { products as seedProducts, testimonials as seedTestimonials } from "@/lib/seed-data.mjs";

const plain = (doc) => JSON.parse(JSON.stringify(doc));

// If MongoDB is not configured or unreachable, the site falls back to the seed content so it never shows an empty page.
async function withDb(fn, fallback) {
  if (!hasDb()) return fallback();
  try {
    await connectDB();
    const result = await fn();
    return result;
  } catch (e) {
    console.error("[db]", e.message);
    return fallback();
  }
}

export async function getProducts() {
  return withDb(
    async () => {
      const rows = await Product.find().sort({ order: 1, createdAt: -1 }).lean();
      return rows.length ? plain(rows) : seedProducts;
    },
    () => seedProducts
  );
}

export async function getProduct(slug) {
  return withDb(
    async () => {
      const row = await Product.findOne({ slug }).lean();
      return row ? plain(row) : seedProducts.find((p) => p.slug === slug) || null;
    },
    () => seedProducts.find((p) => p.slug === slug) || null
  );
}

export async function getTestimonials(limit = 0) {
  return withDb(
    async () => {
      let q = Testimonial.find({ approved: true }).sort({ createdAt: -1 });
      if (limit) q = q.limit(limit);
      const rows = await q.lean();
      return rows.length ? plain(rows) : seedTestimonials.slice(0, limit || undefined);
    },
    () => seedTestimonials.slice(0, limit || undefined)
  );
}
