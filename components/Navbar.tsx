"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "Menu", href: "/#menu" },
  { label: "About", href: "/#about" },
  { label: "Visit", href: "/#visit" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition duration-200 ease-smooth ${
        scrolled ? "bg-ink/95 backdrop-blur-sm border-b border-border-dark" : "bg-transparent"
      }`}
    >
      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-semibold tracking-[0.18em] uppercase">
          Wei's
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-text-light transition duration-200 ease-smooth after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-lantern after:transition after:duration-200 after:ease-smooth hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex">
          <Link href="/#menu" className="btn-primary">
            View Menu
          </Link>
        </div>
        <div className="md:hidden">
          <Link href="/#menu" className="btn-primary text-xs">
            View Menu
          </Link>
        </div>
      </div>
    </header>
  );
}
