import Link from "next/link";
import Logo from "./Logo";
import { NAV, SITE, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo height={44} />
            <p style={{ marginTop: 16, maxWidth: "36ch" }}>
              Websites, mobile apps and business software, built in Pali for businesses across Rajasthan.
            </p>
          </div>
          <div>
            <h4>Pages</h4>
            {NAV.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
          </div>
          <div>
            <h4>Talk to us</h4>
            <a href={`tel:+91${SITE.phone}`}>{SITE.phone}</a>
            <a href={waLink()}>WhatsApp</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`https://instagram.com/${SITE.instagram}`}>Instagram @{SITE.instagram}</a>
          </div>
        </div>
        <div className="fbase">
          <span>© {new Date().getFullYear()} OneWebSolv Pali. All rights reserved.</span>
          <span>{SITE.location}</span>
        </div>
      </div>
    </footer>
  );
}
