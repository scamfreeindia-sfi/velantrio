"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Career" }
];
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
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
          className={`flex items-center justify-between rounded-xl border py-3 text-white transition-all duration-200 ${scrolled ? "px-4 sm:px-6" : "px-0"} ${
            scrolled
              ? "bg-navy/95 backdrop-blur-md border-white/15 shadow-lg"
              : "bg-transparent border-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-9 w-9 rounded-xl overflow-hidden shrink-0 border border-border/80 shadow-2xs group-hover:border-primary/50 transition-colors">
              <Image
                src="/logo.png"
                alt="Velantrio logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight">
                  Velantrio
                </span>
              </div>
              <span className="font-medium -mt-0.5 text-[13px] text-ice">
                IT, AI & Software Solutions
              </span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="transition-colors duration-150 relative py-1 text-white/85 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 shadow-xs bg-coral text-[#081833] hover:bg-coral-hover"
            >
              <span>Become a Partner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              className="md:hidden p-2 rounded-lg transition-colors text-white hover:bg-white/10"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-2 bg-card border border-border rounded-xl p-5 flex flex-col gap-3 shadow-xl animate-fade-up">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-foreground/90 hover:text-primary font-medium py-2 px-3 rounded-lg hover:bg-muted/50 transition-colors text-base"
              >
                {l.label}
              </Link>
            ))}

            <div className="pt-3 mt-1 border-t border-border space-y-2">
              <div className="text-sm text-muted-foreground px-3">
                Direct Desk: +91 8930071652
              </div>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-coral text-[#081833] py-3 text-base font-semibold text-center shadow-xs"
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