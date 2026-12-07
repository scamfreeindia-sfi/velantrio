export interface KeyServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  sla: string;
  summary: string;
  desc: string;
  points: string[];
}

export const companyProfile = {
  brandName: "Velantrio Ventures",
  tagline: "Velantrio Ventures – Your Extended Team, Your Growth Partner.",
  shortTagline: "Your Extended Team, Your Growth Partner",
  headlineLead: "Velantrio Ventures is a business solutions and outsourcing company helping businesses streamline operations, access skilled talent, and build reliable offshore teams.",
  globalDelivery: "We work with international businesses to provide dedicated teams and operational support from India, helping them scale efficiently while maintaining quality and productivity.",
  partnershipStatement: "We believe in building long-term business partnerships through skilled professionals, reliable operations, and technology-driven solutions.",
  location: "Sahibzada Ajit Singh Nagar (Mohali) & Chandigarh, India",
};

export const partnershipPillars = [
  {
    title: "Skilled Professionals",
    desc: "Vetted, domain-trained talent in India aligned with international communication, technical, and quality benchmarks.",
  },
  {
    title: "Reliable Operations",
    desc: "24/7/365 delivery governance, strict SLA discipline, and clean-desk security protocols engineered for consistency.",
  },
  {
    title: "Technology-Driven Solutions",
    desc: "Modern web engineering, CRM integrations, workflow automation, and validated data pipelines that accelerate scale.",
  },
];

export const keyServices: KeyServiceItem[] = [
  {
    id: "offshore-teams",
    title: "Dedicated Offshore Teams & Staffing Solutions",
    shortTitle: "Dedicated Offshore Teams",
    category: "Talent & Scaling",
    sla: "5–14 Day Onboarding",
    summary: "Build reliable, full-time offshore pods in India seamlessly integrated into your internal workflows.",
    desc: "Access pre-vetted operational specialists, analysts, support agents, and engineers working exclusively for your business from our managed Mohali delivery hub.",
    points: [
      "Full-time dedicated pods aligned to your time zone",
      "Managed HR, IT infrastructure, and biometric security",
      "Zero recruitment drag with rapid 5–14 day ramp-up",
    ],
  },
  {
    id: "bpo",
    title: "Business Process Outsourcing (BPO)",
    shortTitle: "Business Process Outsourcing",
    category: "Customer & Back-Office",
    sla: "24/7/365 Active",
    summary: "End-to-end voice, non-voice, KPO research, and specialized back-office workflows built for SLA precision.",
    desc: "Trained BPO and KPO professionals handling inbound/outbound voice, email & live chat support, financial/loan processing, and market research with real-time QA.",
    points: [
      "Omnichannel inbound/outbound voice & <15 min chat support",
      "KPO market research, loan & mortgage back-office processing",
      "100% call & ticket QA scoring with transparent reporting",
    ],
  },
  {
    id: "it-consulting",
    title: "IT Consulting & Technology Solutions",
    shortTitle: "IT Consulting & Tech",
    category: "Technology Advisory",
    sla: "Enterprise Architecture",
    summary: "Strategic technology consulting, workflow automation, and system modernization for growing enterprises.",
    desc: "We align technology with operational goals—auditing bottlenecks, architecting automated data pipelines, and integrating secure cloud and API ecosystems.",
    points: [
      "Process automation & custom API integration architecture",
      "Cloud infrastructure, security audits & system optimization",
      "Scalable technical roadmaps led by senior engineers",
    ],
  },
  {
    id: "web-crm",
    title: "Web & CRM Development",
    shortTitle: "Web & CRM Development",
    category: "Engineering & Platforms",
    sla: "Full-Stack Agile",
    summary: "Custom web applications, internal portals, and tailored CRM ecosystems engineered for productivity.",
    desc: "Full-stack web platforms and CRM implementations across Salesforce, HubSpot, Zoho, Laravel, Node.js, and Python/Django built for speed and reliability.",
    points: [
      "Custom web portals, SaaS dashboards & REST API systems",
      "Salesforce, HubSpot & Zoho CRM customization and sync",
      "Automated lead routing, reporting & role-based access",
    ],
  },
  {
    id: "digital-operations",
    title: "Digital Operations & Business Support",
    shortTitle: "Digital Operations",
    category: "Operational Excellence",
    sla: "99.8% SLA Compliance",
    summary: "Streamlined day-to-day digital execution, logistics coordination, and multi-channel business support.",
    desc: "Keep core business engines running smoothly with dedicated support for digital workflows, freight & dispatch coordination, catalog ops, and executive administration.",
    points: [
      "Back-office administration, billing & document processing",
      "24/7 freight tracking, dispatch & logistics coordination",
      "Standardized SOP execution with daily KPI scorecards",
    ],
  },
  {
    id: "data-management",
    title: "Data Management & Validation",
    shortTitle: "Data Management & Validation",
    category: "Data Integrity",
    sla: "95.4% Accuracy SLA",
    summary: "High-accuracy tele-data validation, CRM hygiene, enrichment, and multi-stage QA scrubbing.",
    desc: "Dual-layer human verification and automated validation protocols that scrub invalid contacts, verify business records, and keep your CRM revenue-ready.",
    points: [
      "Tele-data verification, contact & address scrubbing",
      "CRM deduplication, enrichment & compliance hygiene",
      "Multi-stage QA audit with complete audit trails",
    ],
  },
];
