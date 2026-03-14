import Link from "next/link";

const links = [
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Visit", href: "#visit" },
  { label: "Contact", href: "/contact" },
  { label: "Reserve / Order", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-dark bg-ink">
      <div className="container-shell flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-muted-dark">Wei's</p>
          <p className="mt-2 text-sm text-muted-dark">
            Fort Greene · Neighborhood Chinese · Warm lights and thoughtful comfort food.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-text-light hover:text-lantern">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-dark">
          <span>Instagram</span>
          <span>Facebook</span>
          <span>OpenTable</span>
        </div>
      </div>
    </footer>
  );
}
