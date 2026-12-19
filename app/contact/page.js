import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { SITE, waLink } from "@/lib/site";

export const metadata = { title: "Contact", description: "Call, WhatsApp or message OneWebSolv Pali to start your website, app or software project." };

export default function Contact() {
  return (
    <>
      <section className="page-head glow-bg">
        <div className="wrap">
          <Reveal><h1>Tell us what you want to build</h1></Reveal>
          <Reveal delay={0.1}><p className="lede">We reply the same day, usually within a few hours.</p></Reveal>
        </div>
      </section>
      <section className="wrap contact-grid" style={{ paddingBottom: 60 }}>
        <Reveal>
          <div className="rows">
            <div className="rows-item"><span className="tag">WhatsApp</span><a href={waLink()} target="_blank" rel="noreferrer"><h3>{SITE.phone}</h3></a></div>
            <div className="rows-item"><span className="tag">Call</span><a href={`tel:+91${SITE.phone}`}><h3>{SITE.phone}</h3></a></div>
            <div className="rows-item"><span className="tag">Email</span><a href={`mailto:${SITE.email}`}><h3 style={{ fontSize: "1.1rem", wordBreak: "break-all" }}>{SITE.email}</h3></a></div>
            <div className="rows-item"><span className="tag">Instagram</span><a href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noreferrer"><h3>@{SITE.instagram}</h3></a></div>
            <div className="rows-item"><span className="tag">Office</span><h3>{SITE.location}</h3></div>
          </div>
        </Reveal>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </section>
    </>
  );
}
