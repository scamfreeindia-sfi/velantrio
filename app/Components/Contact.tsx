"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, FileText, Mail, MapPin, Phone } from "lucide-react";
import { OfficeGallery } from "./OfficeGallery";
import { PageSection } from "./site/PageSection";
import { SectionHeading } from "./site/SectionHeading";

const fieldClass =
  "w-full rounded-lg border border-input bg-card px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground transition focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageSection id="contact" tone="tint">
        <SectionHeading
          eyebrow="Direct Operations Intake"
          title="Request a Custom SLA Proposal"
          subtitle="Connect directly with our delivery center in Mohali. We respond with a customized proposal and SLA feasibility breakdown within 2 hours."
        />

        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 rounded-3xl bg-card overflow-hidden shadow-[0_4px_40px_rgba(8,24,51,0.05)]">
          <div className="lg:col-span-5 bg-navy text-white bg-[radial-gradient(120%_80%_at_100%_100%,#1450b8_0%,transparent_75%)] p-7 sm:p-10 lg:p-12">
            <h3 className="text-2xl font-semibold tracking-tight">Velantrio Operations Hub</h3>
            <p className="mt-2 text-base text-ice">Sahibzada Ajit Singh Nagar (Mohali), Punjab Delivery Center</p>
            <div className="mt-10 space-y-8">
              <ContactInfoRow icon={Mail} label="Direct Operations Email" value="info@velantrio.com" href="mailto:info@velantrio.com" />
              <ContactInfoRow icon={Phone} label="Direct Desk Phone" value="+91 8930071652" href="tel:+918930071652" />
              <ContactInfoRow
                icon={MapPin}
                label="Registered Facility Address"
                value="Plot No. I-36, Sector 83, JLPL Industrial Area, SAS Nagar (Mohali), Punjab 140306, India"
              />
              <ContactInfoRow icon={FileText} label="Government Tax ID (GSTIN)" value="03IHZPS5878A1ZK" />
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="lg:col-span-7 space-y-6 p-7 sm:p-10 lg:p-12"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <FormField label="Full Name" name="name" placeholder="Your Full Name" required />
              <FormField label="Corporate Work Email" name="email" type="email" placeholder="you@company.com" required />
              <FormField label="Direct Phone Number" name="phone" placeholder="Enter Phone Number" required />
              <FormField label="Estimated Monthly Volume" name="volume" placeholder="e.g. 50,000 records" />
            </div>
            <div>
              <label htmlFor="scope" className="mb-2 block text-[15px] font-medium text-foreground">
                Project Scope &amp; Specific Accuracy Requirements <span className="text-primary">*</span>
              </label>
              <textarea
                id="scope"
                name="scope"
                required
                rows={5}
                placeholder="Describe your current bottlenecks, target turnaround, required systems (Salesforce, Zendesk, etc.), and timeline…"
                className={`${fieldClass} resize-none`}
              />
            </div>
            <p className="text-[15px] text-muted-foreground">
              All shared data is protected under strict mutual confidentiality protocols.
            </p>
            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2.5 rounded-lg bg-coral px-6 py-4 text-base font-semibold text-[#081833] transition-colors hover:bg-coral-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral cursor-pointer"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
                  Inquiry Received — Delivery Team will respond within 2 hours
                </>
              ) : (
                <>
                  Submit Inquiry &amp; Request Proposal
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </>
              )}
            </button>
          </form>
        </div>
      </PageSection>

      <PageSection>
        <OfficeGallery
          eyebrow="Our Physical Facility"
          title="Inside Our Mohali Operations Hub"
          subtitle="Take a look at the actual delivery center where our operations teams, data analysts, and executive leadership operate 24 hours a day."
        />
      </PageSection>
    </>
  );
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[15px] font-medium text-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className={fieldClass} />
    </div>
  );
}

function ContactInfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <Icon className="mt-0.5 h-6 w-6 shrink-0 text-ice" />
      <div className="min-w-0">
        <p className="text-sm text-ice">{label}</p>
        {href ? (
          <a href={href} className="mt-1 block text-lg font-medium underline-offset-4 hover:underline">{value}</a>
        ) : (
          <p className="mt-1 text-lg font-medium leading-snug">{value}</p>
        )}
      </div>
    </div>
  );
}
