import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { getProducts } from "@/lib/data";
import { waLink } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = { title: "Products", description: "Software products by OneWebSolv Pali, starting with the ExPrep LMS for coaching institutes." };

export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <section className="page-head glow-bg">
        <div className="wrap">
          <Reveal><h1>Software you can start using this week</h1></Reveal>
          <Reveal delay={0.1}><p className="lede">Ready-made products from OneWebSolv, with your branding, your data and support from our team in Pali.</p></Reveal>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 60 }}>
        <div className="pgrid">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}><ProductCard p={p} /></Reveal>
          ))}
        </div>
        <Reveal>
          <p className="lede" style={{ marginTop: 50 }}>
            Need something that isn’t listed? <a href={waLink("Hi, I need custom software.")} style={{ color: "var(--sky)" }} target="_blank" rel="noreferrer">Tell us on WhatsApp</a> and we’ll build it for you.
          </p>
        </Reveal>
      </section>
    </>
  );
}
