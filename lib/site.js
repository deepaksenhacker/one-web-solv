export const SITE = {
  name: "OneWebSolv",
  city: "Pali",
  phone: "9587813656",
  phoneIntl: "919587813656",
  email: "Care.owspali@gmail.com",
  instagram: "ows_pali",
  location: "Pali, Rajasthan, India",
};
export const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/web-build", label: "Web Build" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Clients" },
  { href: "/contact", label: "Contact" },
];
export const waLink = (text = "Hi OneWebSolv, I’d like to talk about a project.") =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(text)}`;
