import Reveal from "@/components/Reveal";
import { SITE, waLink } from "@/lib/site";

export const metadata = { title: "About", description: "OneWebSolv Pali is a web, app and software company based in Pali, Rajasthan, founded by Deepak Sen." };

const WAYS = [
  { t: "Fixed prices you can read", d: "Website packages and plans are listed on the site, so you know the cost before you call." },
  { t: "Delivery on time", d: "A standard business website takes 5 days. We tell you the date at the start and keep to it." },
  { t: "Built to be updated", d: "Your content lives in a database, so products, prices and photos can change without rebuilding the site." },
  { t: "Support after launch", d: "You can reach the same people who built your project, on WhatsApp or by phone." },
];

export default function About() {
  return (
    <>
      <section className="page-head glow-bg">
        <div className="wrap">
          <Reveal><h1>A software team from Pali, working for Rajasthan’s businesses</h1></Reveal>
          <Reveal delay={0.1}><p className="lede">OneWebSolv Pali builds websites, mobile apps and business software, and designs the graphics that go with them.</p></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap split">
          <Reveal>
            <h2>Why we started</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose" style={{ fontSize: "1.1rem" }}>
              <p>Most shops, schools and institutes in smaller cities still run on notebooks, phone calls and word of mouth. Good software exists, but it is priced and designed for big companies in big cities.</p>
              <p>We build the same quality locally, at prices a small business can afford: a website in 5 days, an app on your customers’ phones, and software that replaces the paperwork. Our first product, the ExPrep LMS, lets coaching institutes run their courses and mock tests in their own app.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <Reveal><h2>How we work</h2></Reveal>
          <div className="rows">
            {WAYS.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.07}><div className="rows-item"><h3>{w.t}</h3><p>{w.d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="feature">
              <div>
                <h2>Founded by Deepak Sen</h2>
                <p className="lede" style={{ marginTop: 14 }}>Deepak leads the technical work and makes the product decisions at OneWebSolv. Follow his projects:</p>
                <div className="row" style={{ marginTop: 24 }}>
                  <a className="btn" href="https://github.com/deepaksenhacker" target="_blank" rel="noreferrer">GitHub: deepaksenhacker</a>
                  <a className="btn" href="https://instagram.com/youtuberdeepaksen" target="_blank" rel="noreferrer">Instagram: youtuberdeepaksen</a>
                </div>
              </div>
              <div className="rows" style={{ borderTop: 0 }}>
                <div className="rows-item" style={{ paddingTop: 0 }}><span className="tag">Where</span><b>{SITE.location}</b></div>
                <div className="rows-item"><span className="tag">Call</span><a href={`tel:+91${SITE.phone}`}><b>{SITE.phone}</b></a></div>
                <div className="rows-item" style={{ borderBottom: 0 }}><span className="tag">Business Instagram</span><a href={`https://instagram.com/${SITE.instagram}`}><b>@{SITE.instagram}</b></a></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <div className="cta">
            <h2>Let’s build something for your business</h2>
            <div className="row">
              <a className="btn btn-primary" href={waLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
