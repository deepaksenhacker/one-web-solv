"use client";
import { motion } from "framer-motion";

export default function HeroTitle({ text, as = "h1" }) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.08em" }}>
          <motion.span
            className="word"
            aria-hidden="true"
            variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } } }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
