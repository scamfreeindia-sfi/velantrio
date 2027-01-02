import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import { PUBLIC_LINKEDIN_URL, PUBLIC_X_URL } from "../data/company";
import { mohaliPages, mohaliPath } from "../data/mohaliPages";

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Footer() {
  const isValidUrl = (url: string | null) =>
    Boolean(url && url.toLowerCase() !== "none" && url.startsWith("http"));
  const socialLinks = [
    ...(isValidUrl(PUBLIC_LINKEDIN_URL) && PUBLIC_LINKEDIN_URL
      ? [{ Icon: LinkedinIcon, label: "LinkedIn", href: PUBLIC_LINKEDIN_URL }]
      : []),
    ...(isValidUrl(PUBLIC_X_URL) && PUBLIC_X_URL
      ? [{ Icon: XIcon, label: "X", href: PUBLIC_X_URL }]
      : []),
  ];

  return (
    <footer className="bg-graphite text-white border-t border-white/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-16 pb-28 2xl:pb-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Company Brief Column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-9 w-9 rounded-xl overflow-hidden shrink-0 border border-white/20 shadow-2xs group-hover:border-white/50 transition-colors">
                <Image
                  src="/logo.webp"
                  alt="Velantrio logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-base tracking-tight text-white">
                  Velantrio
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/85 leading-relaxed">
              Velantrio helps international businesses streamline operations, access skilled talent, and build reliable offshore teams from India across BPO, IT consulting, web &amp; CRM development, and data validation.
            </p>
            <p className="text-sm font-semibold text-white">
              Your Extended Team, Your Growth Partner.
            </p>

            <div className="pt-1 space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-white shrink-0 mt-0.5" />
                <span>Plot No. I-36, Sector 83, JLPL Industrial Area, SAS Nagar (Mohali), Punjab 140306</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-white shrink-0" />
                <a href="mailto:info@velantrio.com" className="py-1 hover:text-white transition-colors">info@velantrio.com</a>
              </div>
            </div>

            {socialLinks.length > 0 && (
              <div className="pt-2 flex gap-2">
                {socialLinks.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="h-8 w-8 rounded-sm border border-white/20 bg-white/10 flex items-center justify-center text-white/85 hover:text-white hover:border-white/50 transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Nav Columns */}
          <div className="md:col-span-8 grid grid-cols-2 xl:grid-cols-4 gap-8">
            <FooterCol
              title="Our Key Services"
              links={[
                { name: "Dedicated Offshore Teams", href: "/services/offshore-teams" },
                { name: "Business Process Outsourcing", href: "/services/bpo" },
                { name: "IT Consulting & Tech", href: "/services/it-consulting" },
                { name: "Web & CRM Development", href: "/services/web-crm" },
                { name: "Digital Operations Support", href: "/services/digital-operations" },
                { name: "AI Solutions", href: "/ai-solutions" },
                { name: "Data Management & Validation", href: "/services/data-management" }
              ]}
            />
            <FooterCol
              title="Services in Mohali"
              links={mohaliPages.map((page) => ({ name: page.name, href: mohaliPath(page.slug) }))}
            />
            <FooterCol
              title="Company & Trust"
              links={[
                { name: "About Velantrio", href: "/about" },
                { name: "Target Industries", href: "/industries" },
                { name: "Executive Leadership", href: "/about#leadership" },
                { name: "Careers & Openings", href: "/careers" },
                { name: "Contact Delivery Hub", href: "/contact" }
              ]}
            />
            <FooterCol
              title="Resources & Governance"
              links={[
                { name: "Compliance & Security", href: "/compliance" },
                { name: "Guides & Resources", href: "/resources" },
                { name: "Industry Blog", href: "/blog" },
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" }
              ]}
            />
          </div>

        </div>

        {/* Bottom Verification Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/80">
          <div className="flex flex-wrap gap-x-4 gap-y-1 items-center">
            <span>© {new Date().getFullYear()} Velantrio. All rights reserved.</span>
            <span aria-hidden className="hidden sm:inline text-white/30">|</span>
            <span>GSTIN: 03IHZPS5878A1ZK</span>
            <span aria-hidden className="hidden sm:inline text-white/30">|</span>
            <span>Delivery Hub: Mohali &amp; Chandigarh, Punjab</span>
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="py-1 hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="py-1 hover:text-white transition-colors">Terms</Link>
            <Link href="/security" className="py-1 hover:text-white transition-colors">Security</Link>
            <Link href="/compliance" className="py-1 hover:text-white transition-colors">Compliance</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <div className="text-sm font-semibold text-white mb-4">
        {title}
      </div>
      <ul className="space-y-1 text-sm text-white/80">
        {links.map((l) => (
          <li key={l.name}>
            <Link href={l.href} className="inline-block py-1 hover:text-white transition-colors">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
