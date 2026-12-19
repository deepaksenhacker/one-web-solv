import Link from "next/link";

export default function ProductCard({ p }) {
  const from = p.pricing?.length ? Math.min(...p.pricing.map((x) => x.price)) : null;
  return (
    <Link href={`/products/${p.slug}`} className="pcard" style={{ "--accent": p.accent }}>
      <div className="pcard-img">
        <img src={p.images?.[4] || p.images?.[0]} alt={`${p.name} app screens`} loading="lazy" />
      </div>
      <div className="pcard-body">
        <span className="chip" style={{ justifySelf: "start" }}>{p.category}</span>
        <h3>{p.name}</h3>
        <p>{p.tagline}</p>
        {from && <b>From ₹{from.toLocaleString("en-IN")} per month</b>}
      </div>
    </Link>
  );
}
