"use client";
import { motion } from "framer-motion";

export default function Testimonials({ items }) {
  return (
    <div className="tgrid">
      {items.map((t, i) => (
        <motion.figure
          key={t._id || t.name + i}
          className="tcard"
          style={{ margin: 0, marginBottom: 22 }}
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
        >
          <div className="stars" aria-label={`${t.rating || 5} out of 5`}>{"★".repeat(t.rating || 5)}</div>
          <blockquote>“{t.quote}”</blockquote>
          <figcaption className="who">
            <b>{t.name}</b>
            <span>{[t.role, t.company].filter(Boolean).join(", ")}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
