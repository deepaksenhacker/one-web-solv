import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import TestimonialForm from "@/components/TestimonialForm";
import { getTestimonials } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Happy clients", description: "What clients say about working with OneWebSolv Pali." };

export default async function Page() {
  const items = await getTestimonials();
  return (
    <>
      <section className="page-head glow-bg">
        <div className="wrap">
          <Reveal><h1>Happy clients, happy businesses</h1></Reveal>
          <Reveal delay={0.1}><p className="lede">Shop owners, institute directors and founders on what changed after we built their website, app or software.</p></Reveal>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 40 }}><Testimonials items={items} /></section>
      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Worked with us?</h2>
            <p className="lede" style={{ marginTop: 16 }}>Share a few lines about your experience. We read every review before it goes on the site.</p>
          </Reveal>
          <Reveal delay={0.1}><TestimonialForm /></Reveal>
        </div>
      </section>
    </>
  );
}
