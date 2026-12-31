interface ServiceTerms {
  pricing: { model: string; when: string }[];
  tools: string;
  /** Illustrative targets for buyers to adapt. The page labels them as examples, not commitments. */
  sampleSla: { measure: string; target: string }[];
}

const perPerson = { model: "Monthly fee per person", when: "Suits steady, full-time work. The cost is easy to predict." };
const fixedScope = { model: "Fixed price for a defined scope", when: "Suits projects with clear deliverables and an end date." };
const timeUsed = { model: "Time used", when: "Suits work where the scope is likely to change." };

export const serviceTerms: Record<string, ServiceTerms> = {
  "offshore-teams": {
    pricing: [perPerson, { model: "Blended team fee", when: "Suits larger teams that include a supervisor or quality reviewer." }],
    tools: "The team works in the systems you already use, through named accounts with only the access each role needs.",
    sampleSla: [
      { measure: "Shift attendance", target: "97% of scheduled hours" },
      { measure: "Quality score", target: "95% of reviewed work passes" },
      { measure: "Replacement of a leaver", target: "Within 15 business days" },
      { measure: "Reporting", target: "Daily summary and monthly review" },
    ],
  },
  bpo: {
    pricing: [
      perPerson,
      { model: "Price per transaction", when: "Suits work that is easy to count, such as tickets, orders or forms." },
      { model: "Hourly rate", when: "Suits uneven volume, overflow and out-of-hours cover." },
    ],
    tools: "Agents work in your help desk, phone system and CRM, including Salesforce, HubSpot and Zoho. Files move by API or SFTP.",
    sampleSla: [
      { measure: "Calls answered", target: "80% within 20 seconds" },
      { measure: "First email reply", target: "Within 4 business hours" },
      { measure: "QA score", target: "90% or higher on sampled contacts" },
      { measure: "Back-office accuracy", target: "98% of checked items correct" },
    ],
  },
  "it-consulting": {
    pricing: [fixedScope, timeUsed],
    tools: "We review the systems you already have, including CRMs, cloud hosting, databases and API integrations.",
    sampleSla: [
      { measure: "Written findings", target: "Within 5 business days of the review" },
      { measure: "Reply to questions", target: "Within 1 business day" },
      { measure: "Progress update", target: "Weekly" },
      { measure: "Critical security finding", target: "Reported the same day" },
    ],
  },
  "web-crm": {
    pricing: [fixedScope, timeUsed, { model: "Monthly support", when: "Suits updates, fixes and small improvements after launch." }],
    tools: "Salesforce, HubSpot and Zoho for CRM. Laravel, Node.js and Python/Django for web applications.",
    sampleSla: [
      { measure: "System down", target: "Response within 1 hour" },
      { measure: "Major fault", target: "Response within 4 business hours" },
      { measure: "Minor fault", target: "Response within 2 business days" },
      { measure: "Migration check", target: "Record counts match before launch" },
    ],
  },
  "digital-operations": {
    pricing: [perPerson, { model: "Price per item", when: "Suits work that is easy to count, such as listings, invoices or loads." }],
    tools: "The team works in your order, transport, billing or store system, using written procedures.",
    sampleSla: [
      { measure: "Daily tasks", target: "98% finished by the cut-off time" },
      { measure: "Accuracy", target: "98% of checked items correct" },
      { measure: "Late shipment alert", target: "Within 30 minutes of detection" },
      { measure: "Reporting", target: "Daily scorecard" },
    ],
  },
  "ai-services": {
    pricing: [
      { model: "Fixed-price pilot", when: "Suits a first project that tests one use case." },
      fixedScope,
      { model: "Monthly running cost", when: "Covers monitoring and updates. AI usage fees are extra and depend on volume." },
    ],
    tools: "We connect AI models to your CRM, database, support platform or custom application through APIs.",
    sampleSla: [
      { measure: "Answers accepted by reviewers", target: "90% or higher before launch" },
      { measure: "Sensitive cases", target: "100% passed to a person" },
      { measure: "Quality review", target: "Weekly sample of real cases" },
      { measure: "Fault response", target: "Within 4 business hours" },
    ],
  },
  "data-management": {
    pricing: [
      { model: "Price per record", when: "Suits one-time lists. The rate depends on how many fields are checked." },
      { model: "Price per batch", when: "Suits regular uploads of a similar size." },
      { ...perPerson, when: "Suits continuous CRM maintenance." },
    ],
    tools: "We work from CSV or Excel files, by API or SFTP, or directly in Salesforce, HubSpot or Zoho.",
    sampleSla: [
      { measure: "Audit accuracy", target: "98% of re-checked records correct" },
      { measure: "Call attempts", target: "3 attempts at different times" },
      { measure: "Batch turnaround", target: "Agreed for each batch size" },
      { measure: "Reporting", target: "Daily batch report" },
    ],
  },
};
