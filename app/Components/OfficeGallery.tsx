"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Sparkles
} from "lucide-react";
import { SectionHeading } from "./site/SectionHeading";
import { SkeletonImage } from "./site/SkeletonImage";

export interface OfficeImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
}

export const officeImages: OfficeImage[] = [
  {
    id: 1,
    src: "/office-1.webp",
    alt: "Velantrio Mohali Delivery Floor & Workstations",
    title: "Main Operations & Production Floor",
    tag: "Workstations & Global Ops",
    description: "Spacious, ergonomic workstation bays equipped with multi-monitor capability, dual gigabit fiber connections, and acoustic partitions for maximum focus and throughput.",
    highlights: ["Clean-desk policy", "Dual Gigabit Fiber", "24/7 Operations"]
  },
  {
    id: 2,
    src: "/office-2.webp",
    alt: "Velantrio Modern Office Hub & Ceiling Lighting",
    title: "High-Velocity Operational Hub",
    tag: "Dedicated Facility",
    description: "Custom architectural hexagon lighting, inspiring wall art, and open-plan seating designed for seamless team collaboration and continuous quality calibration.",
    highlights: ["Acoustic Design", "Power Backup", "Biometric Access"]
  },
  {
    id: 3,
    src: "/office-3.webp",
    alt: "Velantrio Executive Cabins & Meeting Rooms",
    title: "Glass Cabins & Governance Suites",
    tag: "Executive & QA Suites",
    description: "Sound-insulated glass conference cabins used for daily QA standups, client SLA reviews, and executive governance meetings.",
    highlights: ["Secure Enclosures", "Executive Briefing", "Isolated QA Pods"]
  }
];

interface OfficeGalleryProps {
  showHeader?: boolean;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  className?: string;
}

export function OfficeGallery({
  showHeader = true,
  eyebrow = "Physical Infrastructure Showcase",
  title = "Inside Our Mohali Delivery Hub",
  subtitle = "Explore our state-of-the-art 24/7 delivery facility located in JLPL Industrial Area, Sector 83, SAS Nagar (Mohali), Punjab.",
  className = ""
}: OfficeGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Close modal on Escape key press, navigate with Left/Right arrows
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev !== null ? (prev - 1 + officeImages.length) % officeImages.length : 0));
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % officeImages.length : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const openerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = selectedIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      openerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <div className={`w-full ${className}`}>
      {showHeader && (
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />
      )}

      <div className={`${showHeader ? "mt-14 lg:mt-20" : ""} grid md:grid-cols-3 gap-x-6 gap-y-12`}>
        {officeImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={(e) => {
              openerRef.current = e.currentTarget;
              setSelectedIndex(index);
            }}
            className="group flex flex-col text-left cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="relative block aspect-[16/11] w-full overflow-hidden rounded-sm bg-muted">
              <SkeletonImage
                src={image.src}
                alt={image.alt}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
              />
            </span>
            <span className="mt-6 text-xl font-semibold tracking-tight text-foreground">{image.title}</span>
            <span className="mt-2 text-base leading-relaxed text-muted-foreground">{image.description}</span>
          </button>
        ))}
      </div>

      <p className="mt-12 flex items-start justify-center gap-2.5 text-base text-muted-foreground">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        Plot No. I-36, Sector 83, JLPL Industrial Area, SAS Nagar (Mohali), Punjab 140306, India
      </p>

      {/* Lightbox Fullscreen Modal */}
      {selectedIndex !== null && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label={officeImages[selectedIndex].title}
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Modal Container */}
          <div 
            className="relative max-w-5xl w-full bg-card rounded-2xl border border-border overflow-x-hidden overflow-y-auto overscroll-contain shadow-2xl flex flex-col max-h-[90dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between sticky top-0 z-20 shrink-0 p-4 [@media(max-height:500px)]:py-2 sm:px-6 border-b border-border bg-muted">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-foreground">
                  {officeImages[selectedIndex].tag}
                </span>
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  Photo {selectedIndex + 1} of {officeImages.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setSelectedIndex(null)}
                  className="h-10 w-10 shrink-0 rounded-lg border border-border bg-background hover:bg-muted flex items-center justify-center text-foreground transition-colors cursor-pointer"
                  aria-label="Close photo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Box */}
            <div className="relative shrink-0 aspect-[16/10] sm:aspect-[16/9] max-h-[60dvh] w-full bg-black flex items-center justify-center overflow-hidden">
              <SkeletonImage
                key={selectedIndex}
                src={officeImages[selectedIndex].src}
                alt={officeImages[selectedIndex].alt}
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-contain"
              />

              {/* Prev / Next Navigation Controls */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((selectedIndex - 1 + officeImages.length) % officeImages.length);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-background/80 hover:bg-background backdrop-blur-md border border-border text-foreground flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((selectedIndex + 1) % officeImages.length);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-background/80 hover:bg-background backdrop-blur-md border border-border text-foreground flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer z-10"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Footer Information */}
            <div className="shrink-0 p-4 sm:p-6 bg-card border-t border-border space-y-2">
              <h3 className="text-lg font-bold text-foreground">
                {officeImages[selectedIndex].title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {officeImages[selectedIndex].description}
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {officeImages[selectedIndex].highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-sm font-medium px-2.5 py-1 rounded-md bg-muted text-foreground border border-border"
                  >
                    <Sparkles className="h-3 w-3 text-primary" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
