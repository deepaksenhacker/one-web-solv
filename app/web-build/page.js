import Link from "next/link";
import Reveal from "@/components/Reveal";
import PricingPlans from "@/components/PricingPlans";
import { waLink } from "@/lib/site";

export const metadata = { title: "Web Build", description: "Professional websites delivered in 5 days with an AI chatbot and free domain and hosting for 1 year." };

const AREAS = ["Business", "Hospital", "NGO", "LMS", "School", "Real estate", "E-commerce", "Manufacturing", "Hotel and restaurant", "Consultancy", "Community", "And many more"];

const PLANS = [
  { plan: "Starter", price: 1999, priceLabel: "₹1,999", period: "one time", note: "A clean one-page site for a small business", features: ["One-page responsive website", "Contact form and WhatsApp button", "Free domain and hosting for 1 year", "Delivered in 5 days"] },
  { plan: "Business", price: 5999, priceLabel: "₹5,999", period: "one time", note: "A full website that works as your online office", highlight: true, features: ["Up to 6 pages with animations", "AI chatbot for visitor questions", "Google-friendly (SEO) setup", "Free domain and hosting for 1 year", "Delivered in 5 days"] },
  { plan: "Premium", price: 9999, priceLabel: "₹9,999", period: "one time", note: "A site you can update yourself", features: ["Everything in Business", "Products, blog or listings managed from a database", "Admin login to edit content", "Priority support", "Free domain and hosting for 1 year"] },
];

const STEPS = [
  { d: "Day 1", t: "Brief and content", p: "We talk on WhatsApp or a call, learn about your business and collect your logo, photos and text." },
  { d: "Day 2", t: "Design", p: "You see the homepage design on your phone and tell us what to change." },
  { d: "Day 3 to 4", t: "Build", p: "We build every page, connect the contact form and chatbot, and make it fast on mobile." },
  { d: "Day 5", t: "Launch", p: "Your domain goes live, we check it on different phones, and we show you how to ask for changes." },
];

export default function WebBuild() {
  return (
    <>
      <section className="page-head glow-bg">
        <div className="wrap">
          <Reveal><h1>A professional website in 5 days</h1></Reveal>
          <Reveal delay={0.1}><p className="lede">Fast, secure and mobile friendly, with an AI chatbot and a free domain and hosting for the first year.</p></Reveal>
          <Reveal delay={0.2}>
            <div className="row" style={{ marginTop: 30 }}>
              <a className="btn btn-primary" href={waLink("Hi, I want a website for my business.")} target="_blank" rel="noreferrer">Start on WhatsApp</a>
              <a className="btn" href="#packages">See packages</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 70 }}>
        <Reveal><h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", marginBottom: 24 }}>Websites we build for</h2></Reveal>
        <div className="areas">{AREAS.map((a, i) => <Reveal key={a} delay={i * 0.03} as="span"><span>{a}</span></Reveal>)}</div>
      </section>

      <section className="section" id="packages" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><h2 style={{ marginBottom: 12 }}>Packages</h2><p className="lede" style={{ marginBottom: 40 }}>Clear prices. Domain and hosting are free for the first year.</p></Reveal>
          <PricingPlans plans={PLANS} cta="Start this package" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <Reveal>
            <h2>How your website gets built</h2>
            <p className="lede" style={{ marginTop: 18 }}>You see progress every day and approve before we go live.</p>
          </Reveal>
          <div className="steps" style={{ borderTop: "1px solid var(--line)" }}>
            {STEPS.map((s, i) => (
              <Reveal key={s.d} delay={i * 0.08}>
                <div className="step"><span className="day">{s.d}</span><div><h3>{s.t}</h3><p>{s.p}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <div className="feature">
            <div>
              <h2>Want it as an app too?</h2>
              <p className="lede">We turn your website into an iOS and Android app, ready for the App Store and Google Play. App projects start from ₹19,000.</p>
              <div className="row" style={{ marginTop: 26 }}>
                <a className="btn btn-primary" href={waLink("Hi, I want a mobile app for my business.")} target="_blank" rel="noreferrer">Ask about an app</a>
                <Link className="btn" href="/products">See our product</Link>
              </div>
            </div>
            <div className="areas" style={{ alignContent: "center" }}>
              {["Website", "iOS app", "Android app", "Admin panel", "AI chatbot", "Payments"].map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
