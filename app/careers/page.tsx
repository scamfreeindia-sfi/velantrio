import { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Heart, Zap } from "lucide-react";
import { ButtonLink } from "@/app/Components/site/ButtonLink";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { Feature } from "@/app/Components/site/Feature";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";
import { SectionHeading } from "@/app/Components/site/SectionHeading";

export const metadata: Metadata = {
  title: "Careers | Velantrio",
  description: "Join the Velantrio team. We are looking for passionate individuals to help us scale and deliver outsourcing and technology operations from Mohali.",
  alternates: {
    canonical: "/careers/",
  },
};

const benefits = [
  { icon: GraduationCap, title: "Learn as you grow", desc: "Build practical expertise through role-specific training, live coaching, and clear skill progression." },
  { icon: Zap, title: "Real responsibility", desc: "Own meaningful work for enterprise clients and see the direct impact of your contribution." },
  { icon: Heart, title: "People first", desc: "Work in a respectful, merit-based culture that values collaboration and work-life balance." },
];

const hiringSteps = [
  { number: "01", title: "Application", desc: "Share your profile and tell us where you would make the biggest impact." },
  { number: "02", title: "Conversation", desc: "Meet the team, discuss the role, and explore the experience you bring." },
  { number: "03", title: "Assessment", desc: "Complete a practical, role-related activity that demonstrates your strengths." },
  { number: "04", title: "Onboarding", desc: "Join with a structured introduction, training plan, and support from day one." },
];

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers at Velantrio"
        title="Do work that moves businesses forward."
        subtitle="Join our delivery hub in Mohali and help ambitious organizations solve complex operational challenges."
        aside={
          <figure>
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl">
              {/* object-right crops out the camera watermark in the photo's lower left. */}
              <Image
                src="/image2.png"
                alt="Workstations at the Velantrio delivery hub in Mohali"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-right"
                priority
              />
            </div>
            <figcaption className="mt-4 text-sm text-ice">Modern delivery hub, Sector 83, Mohali, Punjab</figcaption>
          </figure>
        }
      >
        <ButtonLink href="mailto:careers@velantrio.com">Send your CV</ButtonLink>
      </PageHero>

      <PageSection>
        <SectionHeading
          eyebrow="Life at Velantrio"
          title="More than a place to work"
          subtitle="We give capable people the trust, training, and support to build lasting careers."
        />
        <div className="mt-14 lg:mt-20 grid md:grid-cols-3 gap-10 lg:gap-14">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 90}>
              <Feature icon={benefit.icon} title={benefit.title}>{benefit.desc}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="tint">
        <SectionHeading eyebrow="Our hiring process" title="Clear, respectful, and timely" />
        <ol className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {hiringSteps.map((step, i) => (
            <li key={step.number}>
              <Reveal delay={i * 90}>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-soft text-base font-semibold text-white">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{step.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>

      <ClosingCta
        title="Bring your ambition. We'll help you grow."
        text="Ready to build with us?"
        href="mailto:info@velantrio.com"
        label="info@velantrio.com"
      />
    </PageShell>
  );
}
