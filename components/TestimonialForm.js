"use client";
import { useState } from "react";

export default function TestimonialForm() {
  const [d, setD] = useState({ name: "", company: "", rating: 5, quote: "" });
  const [s, setS] = useState({ status: "idle", text: "" });
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setS({ status: "sending", text: "" });
    try {
      const r = await fetch("/api/testimonials", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setS({ status: "ok", text: "Thank you. Your review will appear after we check it." });
      setD({ name: "", company: "", rating: 5, quote: "" });
    } catch (err) {
      setS({ status: "err", text: err.message || "Could not send." });
    }
  }
  return (
    <form className="form" onSubmit={submit}>
      <div className="two">
        <label className="field">Your name<input required value={d.name} onChange={set("name")} /></label>
        <label className="field">Business and city<input value={d.company} onChange={set("company")} /></label>
      </div>
      <label className="field">Rating
        <select value={d.rating} onChange={set("rating")}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
        </select>
      </label>
      <label className="field">How was your experience?<textarea required rows={4} value={d.quote} onChange={set("quote")} /></label>
      {s.text && <div className={`msg ${s.status}`} role="status">{s.text}</div>}
      <div><button className="btn btn-primary" disabled={s.status === "sending"}>{s.status === "sending" ? "Sending…" : "Share your review"}</button></div>
    </form>
  );
}
