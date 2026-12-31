import type { FaqItem } from "../Components/site/Faq";

export interface IndustryContent {
  metaDescription: string;
  question: string;
  answer: string;
  /** One explanation for each entry in the industry's `services` list, in the same order. */
  serviceDetails: string[];
  /** Decisions that should not be handed to an outsourcing provider. */
  staysWithYou: string[];
  faqs: FaqItem[];
  relatedServices: string[];
}

export const industryContent: Record<string, IndustryContent> = {
  banking: {
    metaDescription:
      "Back-office outsourcing for banks and fintechs: KYC document checks, loan processing, data entry and reconciliation. See what to outsource and what to keep.",
    question: "What can a bank or fintech outsource?",
    answer:
      "Banks and fintechs usually outsource the preparation work around a decision, not the decision itself. Collecting documents, checking that files are complete, entering data and matching transactions can be done by a trained outside team. Approving a customer or a loan stays with the bank.",
    serviceDetails: [
      "Collecting identity documents, checking them for completeness and flagging mismatches for your compliance team.",
      "Sorting, indexing and checking loan files so underwriters receive a complete application.",
      "Entering and double-checking figures from statements, forms and applications.",
      "Matching transactions between systems and listing the differences for review.",
      "Guiding applicants through missing documents and form errors.",
    ],
    staysWithYou: ["Credit and lending decisions", "Suspicious activity reporting", "Risk policy and customer acceptance rules"],
    faqs: [
      { question: "Can KYC be outsourced?", answer: "The document collection and checking work can be outsourced. The regulated institution normally remains responsible for meeting its KYC and AML duties, so final decisions, policy and oversight should stay in house. Check your regulator's outsourcing rules first." },
      { question: "What should a bank ask an outsourcing provider about security?", answer: "Ask who can access the data, how access is removed when someone leaves, whether data can be copied or printed, how files are transferred, and what audit rights you have. Velantrio works with role-based access, a clean-desk policy, biometric entry and a mutual NDA." },
      { question: "How should a fintech start outsourcing?", answer: "Start with one process that has clear rules, such as document completeness checks. Run it alongside your own team, compare the error rates, and expand only when results are steady." },
    ],
    relatedServices: ["bpo", "data-management", "ai-services"],
  },
  insurance: {
    metaDescription:
      "Insurance back-office outsourcing: claims intake, policy administration, data verification and policyholder support. See which tasks fit and which to keep.",
    question: "Which insurance processes can be outsourced?",
    answer:
      "Insurers commonly outsource claims intake, policy updates, document digitization and first-line policyholder support. These tasks are frequent and follow clear rules. Coverage decisions and settlement authority normally stay with the insurer.",
    serviceDetails: [
      "Registering claims, checking that evidence is complete and routing files to the right adjuster.",
      "Handling endorsements, renewals, cancellations and changes to customer details.",
      "Checking policyholder, vehicle or property details against the documents supplied.",
      "Answering questions about claim status, payments and policy documents.",
      "Turning paper forms and scans into indexed, searchable records.",
    ],
    staysWithYou: ["Coverage and settlement decisions", "Underwriting rules and pricing", "Fraud investigations and legal disputes"],
    faqs: [
      { question: "Does outsourcing claims intake slow claims down?", answer: "It should speed them up if files reach adjusters complete. Track the share of claims returned for missing information. If that number does not fall, the intake checklist needs work." },
      { question: "Can an outsourced team handle a surge after a major event?", answer: "An outsourced team can add intake and call capacity faster than most insurers can hire, but only if a trained core team already exists. Agree surge terms and train backup staff before you need them." },
      { question: "What should be in an insurance outsourcing SLA?", answer: "Include intake turnaround, data accuracy, call response time, escalation rules, reporting frequency, data handling rules and your right to audit." },
    ],
    relatedServices: ["bpo", "digital-operations", "data-management"],
  },
  mortgage: {
    metaDescription:
      "Mortgage processing support for lenders: loan setup, document indexing, underwriting preparation and post-closing audits, delivered from Mohali, India.",
    question: "What does outsourced mortgage processing include?",
    answer:
      "Outsourced mortgage processing covers the document-heavy steps around a loan: setting up the file, indexing documents, checking for missing items, preparing files for underwriting and auditing them after closing. The lender keeps the credit decision and all licensed activity.",
    serviceDetails: [
      "Setting up new loan files, entering application data and chasing missing documents.",
      "Preparing files for underwriters by checking conditions, income documents and data consistency.",
      "Naming, sorting and filing loan documents so anyone can find them quickly.",
      "Checking closed files for missing signatures, wrong dates and incomplete documents.",
      "Collecting and organising title information for your title team to review.",
    ],
    staysWithYou: ["Underwriting and credit decisions", "Activities that need a loan originator license", "Final compliance sign-off"],
    faqs: [
      { question: "Can underwriting be outsourced?", answer: "Underwriting preparation can be outsourced, such as checking documents and calculating figures for review. The credit decision should stay with the lender's own authorised underwriters." },
      { question: "Why do lenders outsource mortgage processing?", answer: "Loan volume moves with interest rates and seasons, so a fixed in-house team is often too small or too large. An outside processing team lets a lender adjust capacity without repeated hiring and layoffs." },
      { question: "What is a post-closing audit?", answer: "A post-closing audit is a review of a loan file after funding. It confirms that documents are complete, signed and consistent, so problems are found before the loan is sold, delivered to an investor or examined by a regulator." },
    ],
    relatedServices: ["bpo", "digital-operations", "data-management"],
  },
  healthcare: {
    metaDescription:
      "Healthcare back-office outsourcing: medical billing support, data entry, claims and scheduling. See what to outsource and what to ask about patient data.",
    question: "What healthcare work can be outsourced safely?",
    answer:
      "Healthcare providers can outsource administrative work such as data entry, billing support, claims follow-up and appointment scheduling. Clinical decisions stay with licensed staff. Any provider that handles patient data needs the right contract and access controls before work begins.",
    serviceDetails: [
      "Entering patient and visit details from forms and notes into your system.",
      "Preparing and submitting claims, tracking their status and following up on unpaid items.",
      "Updating, indexing and organising records so staff can find them.",
      "Booking, confirming and rescheduling appointments, and sending reminders.",
      "Checking charges and patient details, and preparing billing data for your review.",
    ],
    staysWithYou: ["Diagnosis, treatment and clinical advice", "Privacy policy and patient consent", "Final responsibility for coding and billing compliance"],
    faqs: [
      { question: "Do US healthcare providers need a BAA to outsource?", answer: "Under HIPAA, a covered entity generally needs a business associate agreement (BAA) with any vendor that handles protected health information on its behalf. Raise this in your first conversation, because it must be in place before patient data is shared." },
      { question: "Which medical billing tasks are easiest to outsource first?", answer: "Eligibility checks, claim status follow-up and payment posting are common starting points because they are rule-based and easy to measure. Coding needs more training and closer review." },
      { question: "How can we limit the patient data an outside team sees?", answer: "Give each person access only to the fields and patients needed for the task, use named accounts, keep the work inside your own system where possible, and review access logs. Remove access on the day someone leaves the project." },
    ],
    relatedServices: ["bpo", "data-management", "digital-operations"],
  },
  telecom: {
    metaDescription:
      "Telecom outsourcing from India: subscriber data validation, billing audits, activation support and technical helpdesk. See which tasks fit and how to start.",
    question: "What do telecom companies outsource?",
    answer:
      "Telecom operators and resellers outsource work that grows with the subscriber base: checking customer details, answering technical and billing questions, supporting activations and auditing invoices. These tasks are frequent, repeatable and needed at all hours.",
    serviceDetails: [
      "Confirming subscriber names, addresses and documents, and correcting records that are out of date.",
      "Comparing invoices with plans and usage to find charges that do not match.",
      "Helping customers complete activation and resolving failed or stuck requests.",
      "Guiding customers through connection and device problems, and escalating network faults.",
      "Indexing contracts, identity documents and service requests.",
    ],
    staysWithYou: ["Network operations and engineering", "Pricing and credit policy", "Regulatory filings"],
    faqs: [
      { question: "How does data validation help a telecom company?", answer: "Accurate subscriber records reduce failed deliveries, billing disputes and repeat calls. They also make it easier to meet subscriber identification rules where those apply." },
      { question: "What is a telecom billing audit?", answer: "A telecom billing audit compares invoices with contracts, plans and usage records. It finds overcharges, missed charges and services that are billed but no longer in use." },
      { question: "Can outsourced agents handle technical support?", answer: "Yes, for tier 1 issues such as setup, activation and common connection faults. Give agents a troubleshooting guide and a clear rule for when to pass a case to your engineers." },
    ],
    relatedServices: ["bpo", "data-management", "offshore-teams"],
  },
  ecommerce: {
    metaDescription:
      "Ecommerce outsourcing: product listings, order processing, inventory data and customer support for online stores and marketplaces, delivered from India.",
    question: "What should an ecommerce business outsource first?",
    answer:
      "Most online stores should start with customer support or product listings. Both take many hours, follow clear rules and grow with sales. Keep pricing, brand and supplier relationships in house.",
    serviceDetails: [
      "Creating listings, filling in attributes, resizing images and correcting errors across channels.",
      "Checking orders, updating tracking and chasing shipments that are late.",
      "Answering questions by email, chat and phone, including returns and refunds under your policy.",
      "Sorting reviews by topic so you can see which product problems come up most.",
      "Comparing stock figures across channels and flagging items that do not match.",
    ],
    staysWithYou: ["Pricing and promotions", "Supplier negotiations", "Brand voice and refund policy"],
    faqs: [
      { question: "How do I prepare an outsourced support team for the holiday season?", answer: "Start training well before the peak, not during it. Write answers to your most common questions, agree refund limits agents can approve, and run a small live trial so problems appear while volume is still low." },
      { question: "What information is needed to outsource product listings?", answer: "Provide a sample of finished listings, the required attributes for each category, naming rules, image rules and access to source data from suppliers. A style guide prevents most rework." },
      { question: "Can one team support several sales channels?", answer: "Yes, if messages and orders flow into one help desk or the team has access to each channel. Channel rules differ on returns and response times, so document them separately." },
    ],
    relatedServices: ["digital-operations", "bpo", "data-management"],
  },
  saas: {
    metaDescription:
      "Outsourced support and operations for SaaS companies: tier 1 and 2 support, lead enrichment, onboarding help and data migration from Mohali, India.",
    question: "When should a SaaS company outsource support?",
    answer:
      "A SaaS company is ready to outsource support when the same questions keep coming up, developers or founders are answering tickets, or customers are waiting overnight. Outsource tier 1 first, and keep a direct path to your product team for bugs.",
    serviceDetails: [
      "Solving how-to and account questions, reproducing issues and writing clear bug reports.",
      "Finding contacts, checking details and filling in missing company data for sales.",
      "Helping new customers complete setup steps and import their first data.",
      "Mapping, cleaning and checking customer data as it moves from another tool.",
      "Handling plan changes, failed payments and invoice questions under your policy.",
    ],
    staysWithYou: ["Product roadmap and bug priorities", "Key account relationships", "Production access and security incidents"],
    faqs: [
      { question: "What is the difference between tier 1 and tier 2 support?", answer: "Tier 1 handles common questions with known answers, such as password resets and how-to requests. Tier 2 investigates problems that need deeper product knowledge, such as reproducing a fault. Bugs that need a code change go to your developers." },
      { question: "How do we train an outside team on our software?", answer: "Give them a test account, your help articles, recorded demos and a set of real past tickets. Have them answer old tickets first and compare their replies with yours before they talk to customers." },
      { question: "Will outsourced support hurt our product feedback?", answer: "Only if tickets stop reaching your product team. Agree on tags for feature requests and bugs, and review a summary every week." },
    ],
    relatedServices: ["offshore-teams", "bpo", "web-crm"],
  },
  "legal-services": {
    metaDescription:
      "Legal process outsourcing for law firms and legal teams: document formatting, contract abstraction, transcription and case administration under NDA.",
    question: "What is legal process outsourcing (LPO)?",
    answer:
      "Legal process outsourcing (LPO) means using an outside team for legal support work such as formatting documents, summarising contract terms, transcription and case file administration. Lawyers supervise the work and give all legal advice.",
    serviceDetails: [
      "Applying house style, numbering, tables of contents and court formatting rules.",
      "Pulling key terms such as dates, parties, renewal and termination clauses into a structured summary.",
      "Turning recorded dictation, meetings and interviews into accurate text.",
      "Keeping case files, calendars and document indexes up to date.",
      "Collecting and formatting the records your team needs for compliance reports.",
    ],
    staysWithYou: ["Legal advice and strategy", "Court filings and client representation", "Privilege decisions and conflict checks"],
    faqs: [
      { question: "Is it ethical for a law firm to outsource work?", answer: "Many bar associations allow it when lawyers supervise the work, protect confidentiality and meet any duty to inform clients. Rules differ by jurisdiction, so check with your own bar or regulator." },
      { question: "What is contract abstraction?", answer: "Contract abstraction is the process of pulling key terms from a contract into a short, structured summary. It typically covers parties, dates, payment terms, renewal, termination and unusual obligations." },
      { question: "How is confidentiality protected?", answer: "Velantrio signs a mutual NDA on every engagement, limits access to the assigned people, enforces a clean-desk policy and transfers files over encrypted channels. Firms should also redact anything the task does not need." },
    ],
    relatedServices: ["bpo", "digital-operations", "ai-services"],
  },
  logistics: {
    metaDescription:
      "Logistics back-office outsourcing for UK hauliers, freight forwarders and 3PLs: order entry, 24/7 shipment tracking, customer updates and paperwork.",
    question: "What logistics tasks can UK companies outsource?",
    answer:
      "UK hauliers, freight forwarders and 3PLs often outsource shipment tracking, order entry, customer updates and paperwork. These tasks run day and night and pull transport planners away from solving real problems. Carrier selection and rate decisions stay with your team.",
    serviceDetails: [
      "Entering orders, checking details and confirming pickup and delivery windows.",
      "Checking load status, updating your system and raising delays early.",
      "Answering where-is-my-shipment questions and sharing delivery updates.",
      "Checking addresses, weights and reference numbers before they cause a failed delivery.",
      "Collecting and indexing CMR notes, bills of lading, proofs of delivery (PODs) and invoices.",
    ],
    staysWithYou: ["Carrier selection and rate negotiation", "Safety and driver compliance", "Claims decisions"],
    faqs: [
      { question: "How does outsourced track and trace work?", answer: "The team checks each load at agreed times, using carrier portals, tracking tools or phone calls. They update your transport system and alert your dispatcher when a load is late or not responding." },
      { question: "How do working hours in India line up with the UK?", answer: "India is 4.5 hours ahead of the UK in summer and 5.5 hours ahead in winter. A day shift in India starts before UK offices open, so overnight deliveries can be checked and a status report can be ready for the morning. Later shifts cover UK afternoons and nights." },
      { question: "Can UK customs paperwork be outsourced?", answer: "The preparation can be, such as collecting commercial invoices, packing lists and commodity details and checking that they match. The declaration should be submitted by your customs agent or authorised staff, and the importer or exporter remains responsible for accurate information." },
      { question: "Which logistics task is best to outsource first?", answer: "Start with tracking updates or proof-of-delivery collection. Both are easy to measure, carry low risk and quickly show whether the team communicates well." },
    ],
    relatedServices: ["digital-operations", "bpo", "data-management"],
  },
};
