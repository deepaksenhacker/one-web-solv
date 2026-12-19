import Link from "next/link";
import HeroTitle from "@/components/HeroTitle";
import Reveal from "@/components/Reveal";
import ArchShowcase from "@/components/ArchShowcase";
import Testimonials from "@/components/Testimonials";
import { getProducts, getTestimonials } from "@/lib/data";
import { waLink } from "@/lib/site";

export const dynamic = "force-dynamic";

const SERVICES = [
  { t: "Websites", tag: "Ready in 5 days", d: "Business, hospital, school, NGO, real estate, shop and more. Fast, secure, mobile friendly and found on Google, with an AI chatbot that answers visitors." },
  { t: "Mobile apps", tag: "iOS and Android", d: "Turn your website into an app your customers install, or build a new one from scratch and publish it on the App Store and Google Play." },
  { t: "Business software", tag: "Billing, ERP and LMS", d: "Software that replaces notebooks and spreadsheets: billing, stock, school management, distributor management and learning apps." },
];

export default async function Home() {
  const [products, reviews] = await Promise.all([getProducts(), getTestimonials(3)]);
  const f = products.find((p) => p.featured) || products[0];
  const from = f?.pricing?.length ? Math.min(...f.pricing.map((x) => x.price)) : null;

  return (
    <>
      <section className="hero glow-bg" style={{ paddingBottom: 170 }}>
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <Reveal y={10}>
            <span className="hero-badge"><i>Offer</i> Free domain and hosting for 1 year with every website</span>
          </Reveal>
          <HeroTitle text="We build the website and app your business runs on." />
          <Reveal delay={0.5}>
            <p className="lede">OneWebSolv Pali designs websites, mobile apps and business software for shops, schools, institutes and companies across Rajasthan.</p>
          </Reveal>
          <Reveal delay={0.65}>
            <div className="row">
              <Link href="/web-build" className="btn btn-primary">Start a web build</Link>
              <Link href="/products" className="btn">See our product</Link>
            </div>
          </Reveal>
        </div>
        <div className="horizon" />
      </section>

      {f && (
        <section className="arch-sec">
          <Reveal className="arch-head wrap">
            <h2>{f.name}: a learning app for your institute</h2>
            <p className="lede">Video courses, PDF notes, mock tests and doubts, all under your institute’s name, with an admin panel to run it.</p>
            <Link href={`/products/${f.slug}`} className="btn btn-primary">Explore {f.name}</Link>
          </Reveal>
          <ArchShowcase images={f.images.filter((s) => !s.includes("tilt"))} />
        </section>
      )}

      <section className="wrap" style={{ marginTop: -30, position: "relative", zIndex: 4 }}>
        <Reveal>
          <div className="facts">
            <div className="fact"><b>5 days</b><span>from brief to a live website</span></div>
            <div className="fact"><b>₹0</b><span>domain and hosting charge in year one</span></div>
            <div className="fact"><b>iOS and Android</b><span>apps built from your website</span></div>
            <div className="fact"><b>10+</b><span>business areas we build for</span></div>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>What we build for you</h2>
            <p className="lede" style={{ marginTop: 18 }}>One team for the website, the app and the software behind them.</p>
          </Reveal>
          <div className="rows">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08}>
                <div className="rows-item">
                  <span className="tag">{s.tag}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {f && (
        <section className="wrap" style={{ paddingBottom: 40 }}>
          <Reveal>
            <div className="feature" style={{ "--accent": f.accent }}>
              <div>
                <span className="chip">{f.category}</span>
                <h2>{f.name}</h2>
                <p className="lede">{f.description}</p>
                {from && <p className="price-from">From <b>₹{from.toLocaleString("en-IN")}</b> per month</p>}
                <div className="row">
                  <Link href={`/products/${f.slug}`} className="btn btn-primary">See features and pricing</Link>
                  <a className="btn" href={waLink(`Hi, I’d like a demo of ${f.name}.`)} target="_blank" rel="noreferrer">Ask for a demo</a>
                </div>
              </div>
              <div className="feature-img"><img src={f.images[4] || f.images[0]} alt={`${f.name} app screens`} /></div>
            </div>
          </Reveal>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2 style={{ maxWidth: "16ch", marginBottom: 40 }}>Happy clients, in their words</h2>
          </Reveal>
          <Testimonials items={reviews} />
          <Link href="/testimonials" className="btn">Read all client reviews</Link>
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <div className="cta">
            <h2>Tell us what your business needs</h2>
            <p className="lede center">Share your idea on WhatsApp and we’ll reply with a plan and a price.</p>
            <div className="row">
              <a className="btn btn-primary" href={waLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              <Link className="btn" href="/contact">Send a message</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
