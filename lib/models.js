import mongoose from "mongoose";
const { Schema } = mongoose;

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: String,
    tagline: String,
    description: String,
    longDescription: [String],
    features: [String],
    customers: [{ name: String, detail: String }],
    pricing: [
      {
        plan: String,
        price: Number,
        period: String,
        note: String,
        features: [String],
        highlight: Boolean,
      },
    ],
    videoUrl: String,
    images: [String],
    logo: String,
    accent: { type: String, default: "#2f7bff" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TestimonialSchema = new Schema(
  {
    name: { type: String, required: true },
    role: String,
    company: String,
    quote: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    project: String,
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const ContactSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: String,
    email: String,
    service: String,
    budget: String,
    message: { type: String, required: true },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);
export const Testimonial =
  mongoose.models.Testimonial || mongoose.model("Testimonial", TestimonialSchema);
export const ContactMessage =
  mongoose.models.ContactMessage || mongoose.model("ContactMessage", ContactSchema);
