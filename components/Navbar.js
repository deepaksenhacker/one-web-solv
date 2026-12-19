"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { NAV } from "@/lib/site";

export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const isActive = (href) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      <motion.header
        className={`nav ${scrolled || open ? "scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="wrap nav-in">
          <Link href="/" aria-label="OneWebSolv Pali home"><Logo /></Link>
          <nav className="links" aria-label="Main">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""}>
                {isActive(l.href) && (
                  <motion.span layoutId="navpill" className="pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="btn btn-primary nav-cta">Get a quote</Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M3 1l14 12M17 1L3 13" /> : <path d="M1 1h18M1 7h18M1 13h18" />}
            </svg>
          </button>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {NAV.map((l, i) => (
              <motion.div key={l.href} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                <Link href={l.href}>{l.label}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
