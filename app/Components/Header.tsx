"use client";

import { companyFacts } from "../data/company";
import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" }
];
// Text colors for the menu while it sits on a dark hero.
const onDarkColors = {
  "--foreground": "#f8fafc",
  "--muted-foreground": "#c3c8d0",
  "--primary": "#8fbcff",
} as CSSProperties;

export function Header({ darkHero = false }: { darkHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    let frameId: number;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        frameId = requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200">      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2.5 sm:py-3">
        <nav
          className="relative flex items-center justify-between py-3 text-foreground"
          style={darkHero && !scrolled ? onDarkColors : undefined}
        >
          {/* The bar is its own layer that only fades, so the logo and buttons never move on scroll. */}
          <span
            aria-hidden
            className={`absolute inset-y-0 -inset-x-2 sm:-inset-x-4 -z-10 rounded-sm border border-border bg-card/95 shadow-md backdrop-blur-md transition-opacity duration-200 ${scrolled ? "opacity-100" : "opacity-0"}`}
          />
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-11 w-11 shrink-0">
              <Image
                src="/logo.webp"
                alt="Velantrio logo"
                fill
                className="object-contain"
                preload
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display-wide font-bold text-lg tracking-tight">
                  Velantrio
                </span>
              </div>
              <span className="font-medium -mt-0.5 text-[13px] max-[359px]:hidden text-muted-foreground">
                IT, AI & Software Solutions
              </span>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="transition-colors duration-150 relative py-1 text-foreground/80 hover:text-primary aria-[current=page]:text-primary aria-[current=page]:font-semibold"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-150 shadow-xs bg-action text-white hover:bg-action-hover"
            >
              <span>Become a Partner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              className="lg:hidden p-2.5 rounded-lg transition-colors text-foreground hover:bg-foreground/10"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden mt-2 bg-card border border-border rounded-sm p-5 flex flex-col gap-3 shadow-xl animate-fade-up max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="text-foreground/90 aria-[current=page]:text-primary hover:text-primary font-medium py-2 px-3 rounded-lg hover:bg-muted/50 transition-colors text-base"
              >
                {l.label}
              </Link>
            ))}

            <div className="pt-3 mt-1 border-t border-border space-y-2">
              <a href={`tel:${companyFacts.phone.replace(/\s/g, "")}`} className="block px-3 py-1 text-base text-muted-foreground hover:text-primary">
                Direct Desk: {companyFacts.phone}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-sm bg-action text-white py-3 text-base font-semibold text-center shadow-xs"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}