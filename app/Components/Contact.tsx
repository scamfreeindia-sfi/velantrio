"use client";

import { Suspense, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Mail, MapPin, Phone } from "lucide-react";
import { useCooldown } from "@/lib/useCooldown";
import { OfficeGallery } from "./OfficeGallery";
import { PageSection } from "./site/PageSection";
import { SectionHeading } from "./site/SectionHeading";

const fieldClass =
  "w-full rounded-sm border border-input bg-card px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground transition focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25";

const INBOX = "info@velantrio.com";
// Set NEXT_PUBLIC_CONTACT_ENDPOINT to a form service URL to send without leaving the page.
// Its origin must also be added to connect-src in public/.htaccess.
// Until then the form opens the visitor's email app with the message filled in.
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const REQUEST_TIMEOUT_MS = 20_000;

type Status = "idle" | "sending" | "sent" | "drafted" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState(`mailto:${INBOX}`);
  const inFlight = useRef(false);
  const canSubmit = useCooldown(1000);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !canSubmit()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    // Hidden from people, so only bots fill it in. Look successful and send nothing.
    if (data.get("fax_number")) {
      setStatus("sent");
      return;
    }
    data.delete("fax_number");
    const field = (name: string) => String(data.get(name) ?? "").trim();

    const body = [
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
      `Phone: ${field("phone")}`,
      `Estimated monthly volume: ${field("volume") || "Not given"}`,
      "",
      field("scope"),
    ].join("\r\n");
    const link = `mailto:${INBOX}?subject=${encodeURIComponent(`Website inquiry from ${field("name")}`)}&body=${encodeURIComponent(body)}`;
    setMailto(link);

    if (!endpoint) {
      window.location.href = link;
      setStatus("drafted");
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`Form request failed with ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <>
      <PageSection id="contact" tone="steel">
        <SectionHeading
          eyebrow="Direct Operations Intake"
          title="Request a Custom SLA Proposal"
          subtitle="Connect directly with our delivery center in Mohali. We respond with a customized proposal and SLA feasibility breakdown within 2 hours."
        />

        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 rounded-sm bg-card overflow-hidden shadow-[0_4px_40px_rgba(8,24,51,0.05)]">
          <div className="lg:col-span-5 bg-graphite text-white facet-dark p-7 sm:p-10 lg:p-12">
            <h3 className="text-2xl font-semibold tracking-tight">Velantrio Operations Hub</h3>
            <p className="mt-2 text-base text-silver">Sahibzada Ajit Singh Nagar (Mohali), Punjab Delivery Center</p>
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
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-6 p-7 sm:p-10 lg:p-12"
          >
            <div hidden>
              <label htmlFor="fax_number">Leave this empty</label>
              <input id="fax_number" name="fax_number" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <FormField label="Full Name" name="name" autoComplete="name" placeholder="Your Full Name" maxLength={100} required />
              <FormField label="Corporate Work Email" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required />
              <FormField label="Direct Phone Number" name="phone" type="tel" autoComplete="tel" placeholder="Enter Phone Number" maxLength={30} required />
              <FormField label="Estimated Monthly Volume" name="volume" placeholder="e.g. 50,000 records" maxLength={100} />
            </div>
            <div>
              <label htmlFor="scope" className="mb-2 block text-[15px] font-medium text-foreground">
                Project Scope &amp; Specific Accuracy Requirements <span className="text-primary">*</span>
              </label>
              <Suspense fallback={<ScopeField />}>
                <ScopeFieldWithTopic />
              </Suspense>
            </div>
            <p className="text-[15px] text-muted-foreground">
              All shared data is protected under strict mutual confidentiality protocols.
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group w-full inline-flex items-center justify-center gap-2.5 rounded-sm bg-action px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-action-hover disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action cursor-pointer"
            >
              {/* Both labels share one grid cell, so the button keeps its size while sending. */}
              <span className="grid">
                <span className={`col-start-1 row-start-1 ${status === "sending" ? "invisible" : ""}`}>Submit Inquiry &amp; Request Proposal</span>
                <span className={`col-start-1 row-start-1 self-center ${status === "sending" ? "" : "invisible"}`}>Sending…</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </button>
            <div role="status" className="text-base leading-relaxed text-foreground empty:hidden">
              {status === "sent" && (
                <p className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  Inquiry received. Our delivery team will respond within 2 hours.
                </p>
              )}
              {status === "drafted" && (
                <p>
                  Your email app should now be open with this inquiry filled in. <strong>Press send there to reach us.</strong>{" "}
                  Nothing opened? <a href={mailto} className="font-semibold text-primary underline underline-offset-4">Try again</a>{" "}
                  or write to {INBOX}.
                </p>
              )}
              {status === "error" && (
                <p>
                  We couldn&apos;t send your inquiry. Your details are still here, so please try again or{" "}
                  <a href={mailto} className="font-semibold text-primary underline underline-offset-4">send it by email</a>.
                </p>
              )}
            </div>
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

function ScopeField({ defaultValue }: { defaultValue?: string }) {
  return (
      <textarea
      id="scope"
      maxLength={1500}
      name="scope"
      defaultValue={defaultValue}
      required
      rows={5}
      placeholder="Describe your current bottlenecks, target turnaround, required systems (Salesforce, Zendesk, etc.), and timeline…"
      className={`${fieldClass} resize-none`}
    />
  );
}

/** Resource links arrive as /contact?topic=... so the visitor need not retype the title. */
function ScopeFieldWithTopic() {
  const topic = useSearchParams().get("topic");
  return <ScopeField key={topic} defaultValue={topic ? `Please send me: ${topic.slice(0, 200)}` : undefined} />;
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  maxLength,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[15px] font-medium text-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} maxLength={maxLength} className={fieldClass} />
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
      <Icon className="mt-0.5 h-6 w-6 shrink-0 text-silver" />
      <div className="min-w-0">
        <p className="text-sm text-silver">{label}</p>
        {href ? (
          <a href={href} className="mt-1 block text-lg font-medium underline-offset-4 hover:underline">{value}</a>
        ) : (
          <p className="mt-1 text-lg font-medium leading-snug">{value}</p>
        )}
      </div>
    </div>
  );
}
