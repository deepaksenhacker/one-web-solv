"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { waLink } from "@/lib/site";

export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", text: "" });
  const [data, setData] = useState({ name: "", phone: "", email: "", service: "Website", budget: "", message: "" });
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setState({ status: "sending", text: "" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Something went wrong.");
      setState({ status: "ok", text: "Thanks, we have your message and will call you soon." });
      setData({ name: "", phone: "", email: "", service: "Website", budget: "", message: "" });
    } catch (err) {
      setState({ status: "err", text: err.message });
    }
  }

  const wa = waLink(`Hi OneWebSolv, I’m ${data.name || "interested"} and need a ${data.service}. ${data.message}`);

  return (
    <form className="form" onSubmit={submit}>
      <div className="two">
        <label className="field">Your name<input required value={data.name} onChange={set("name")} autoComplete="name" /></label>
        <label className="field">Phone<input value={data.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" /></label>
      </div>
      <div className="two">
        <label className="field">Email<input type="email" value={data.email} onChange={set("email")} autoComplete="email" /></label>
        <label className="field">What do you need?
          <select value={data.service} onChange={set("service")}>
            <option>Website</option><option>Mobile app</option><option>Business software</option>
            <option>ExPrep LMS</option><option>Graphic design</option><option>Something else</option>
          </select>
        </label>
      </div>
      <label className="field">Budget (optional)<input value={data.budget} onChange={set("budget")} placeholder="For example ₹10,000" /></label>
      <label className="field">Tell us about your business<textarea required rows={5} value={data.message} onChange={set("message")} /></label>
      <AnimatePresence mode="wait">
        {state.text && (
          <motion.div key={state.status} className={`msg ${state.status}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status">
            {state.text}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="row">
        <button className="btn btn-primary" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Send message"}</button>
        <a className="btn" href={wa} target="_blank" rel="noreferrer">Send on WhatsApp</a>
      </div>
    </form>
  );
}
