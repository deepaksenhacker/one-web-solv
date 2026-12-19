"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function ArchShowcase({ images: source, count = 7 }) {
  const images = Array.from({ length: count }, (_, i) => source[i % source.length]);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-16, 16]);
  const step = 13;
  const start = -((images.length - 1) / 2) * step;

  return (
    <div className="arch" ref={ref}>
      <motion.div
        className="wheel"
        style={{ rotate }}
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {images.map((src, i) => (
          <div key={i} className="spoke" style={{ transform: `rotate(${start + i * step}deg)` }}>
            <div className="phone">
              <img src={src} alt="" loading="lazy" />
            </div>
          </div>
        ))}
      </motion.div>
      <div className="arch-fade" />
    </div>
  );
}
