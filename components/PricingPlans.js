"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PricingPlans({ plans, cta = "Choose this plan", href = "/contact", period = true }) {
  return (
    <div className="plans">
      {plans.map((pl, i) => (
        <motion.div
          key={pl.plan}
          className={`plan ${pl.highlight ? "hl" : ""}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -8 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
        >
          {pl.highlight && <span className="badge">Most chosen</span>}
          <div>
            <h3>{pl.plan}</h3>
            <p className="note">{pl.note}</p>
          </div>
          <div className="amt">
            {pl.priceLabel || `₹${pl.price.toLocaleString("en-IN")}`}
            {pl.period && <small>{pl.period}</small>}
          </div>
          <ul className="tick">{pl.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <Link href={href} className={`btn ${pl.highlight ? "btn-primary" : ""}`} style={{ justifyContent: "center" }}>
            {cta}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
