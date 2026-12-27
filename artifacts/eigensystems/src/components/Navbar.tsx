import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import logoPath from "@assets/eigensystems-logo-transparent.webp";

const primaryLinks = [
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
  { name: "Industries", href: "#industries" },
  { name: "People", href: "#people" },
];

const moreLinks = [
  { name: "About", href: "#about" },
  { name: "Research", href: "#research" },
  { name: "Partners", href: "#partners" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={logoPath}
            alt="Eigensystems"
            width="180"
            height="69"
            className="h-10 w-auto max-w-[180px]"
            style={{ filter: "brightness(0) invert(1)", maxWidth: "180px", height: "auto" }}
          />
        </div>

        <div className="hidden md:flex items-center gap-8">
          {primaryLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}

          <div ref={moreRef} className="relative">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              aria-label="More navigation links"
              aria-expanded={moreOpen}
            >
              More
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div className="absolute top-full right-0 mt-3 w-40 bg-background border border-border rounded-xl shadow-xl py-1 overflow-hidden">
                {moreLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <Button asChild className="bg-primary text-background hover:bg-primary/90 font-semibold px-6">
            <a href="#contact">Get in Touch</a>
          </Button>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border p-6 flex flex-col gap-4">
          {[...primaryLinks, ...moreLinks].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-foreground hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button asChild className="mt-4 bg-primary text-background hover:bg-primary/90 font-semibold w-full">
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Get in Touch</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
