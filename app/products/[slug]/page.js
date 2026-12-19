import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import VideoPlayer from "@/components/VideoPlayer";
import PricingPlans from "@/components/PricingPlans";
import { getProduct } from "@/lib/data";
import { waLink } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const p = await getProduct(params.slug);
  return p ? { title: p.name, description: p.description } : { title: "Product not found" };
}

export default async function ProductPage({ params }) {
  const p = await getProduct(params.slug);
  if (!p) notFound();
  const hero = p.images?.[4] || p.images?.[0];
  const phones = (p.images || []).filter((s) => !s.includes("tilt"));
  const from = p.pricing?.length ? Math.min(...p.pricing.map((x) => x.price)) : null;
  const soft = `${p.accent || "#2f7bff"}55`;

  return (
    <>
      <section className="page-head glow-bg">
        <div className="wrap pd-hero" style={{ "--accent": p.accent, "--accent-soft": soft }}>
          <div>
            <div className="logo-row">
              {p.logo && <img src={p.logo} alt={`${p.name} logo`} />}
              <span className="chip">{p.category}</span>
            </div>
            <Reveal><h1 style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>{p.tagline}</h1></Reveal>
            <Reveal delay={0.1}><p className="lede" style={{ margin: "18px 0 0" }}>{p.description}</p></Reveal>
            {from && <p className="price-from">Plans from <b>₹{from.toLocaleString("en-IN")}</b> per month</p>}
            <div className="row">
              <a className="btn btn-primary" href={waLink(`Hi, I’d like a demo of ${p.name}.`)} target="_blank" rel="noreferrer">Book a demo</a>
              <a className="btn" href="#pricing">See pricing</a>
            </div>
          </div>
          <Reveal className="pd-hero-img"><img src={hero} alt={`${p.name} app screens`} /></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Reveal><VideoPlayer url={p.videoUrl} poster={hero} title={p.name} /></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <Reveal>
            <h2>What it does</h2>
            <div className="prose" style={{ marginTop: 22 }}>{(p.longDescription || []).map((t, i) => <p key={i}>{t}</p>)}</div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="tick" style={{ fontSize: "1.08rem" }}>{(p.features || []).map((f) => <li key={f}>{f}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      {phones.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal><h2 style={{ marginBottom: 26 }}>Inside the app</h2></Reveal>
            <div className="gallery" tabIndex={0} aria-label="App screenshots">
              {phones.map((src, i) => <img key={src} src={src} alt={`${p.name} screen ${i + 1}`} loading="lazy" />)}
            </div>
          </div>
        </section>
      )}

      {p.customers?.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal><h2 style={{ marginBottom: 30 }}>Who uses {p.name}</h2></Reveal>
            <div className="customers">
              {p.customers.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.06}>
                  <div><h3>{c.name}</h3><p>{c.detail}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.pricing?.length > 0 && (
        <section className="section" id="pricing" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal><h2 style={{ marginBottom: 12 }}>Pricing</h2><p className="lede" style={{ marginBottom: 40 }}>Simple monthly plans. Setup help is included.</p></Reveal>
            <PricingPlans plans={p.pricing} cta="Get this plan" href="/contact" />
          </div>
        </section>
      )}

      <section className="wrap">
        <Reveal>
          <div className="cta">
            <h2>See {p.name} on your own phone</h2>
            <p className="lede center">We’ll set up a demo with your institute’s name on it.</p>
            <div className="row">
              <a className="btn btn-primary" href={waLink(`Hi, I’d like a demo of ${p.name}.`)} target="_blank" rel="noreferrer">Book a demo on WhatsApp</a>
              <Link className="btn" href="/products">All products</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
