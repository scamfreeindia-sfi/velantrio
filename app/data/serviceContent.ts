import type { FaqItem } from "../Components/site/Faq";

interface TitledText {
  title: string;
  text: string;
}

export interface ServiceContent {
  /** Page title and description shown in search results. */
  metaTitle: string;
  metaDescription: string;
  /** A question buyers ask, and a first paragraph that answers it without needing the rest of the page. */
  question: string;
  answer: string[];
  included: TitledText[];
  steps: TitledText[];
  metrics: { name: string; meaning: string }[];
  goodFit: string[];
  poorFit: string[];
  faqs: FaqItem[];
  related: string[];
  relatedPosts: string[];
}

export const serviceContent: Record<string, ServiceContent> = {
  "offshore-teams": {
    metaTitle: "Dedicated Offshore Teams in India",
    metaDescription:
      "Hire a dedicated offshore team in Mohali, India. See which roles fit, how onboarding works, what you control and what Velantrio manages for you.",
    question: "What is a dedicated offshore team?",
    answer: [
      "A dedicated offshore team is a group of full-time people in another country who work only for your business. You decide what they work on. The provider employs them and handles hiring, office space, equipment, IT and HR.",
      "Velantrio builds these teams at its delivery center in Mohali, India. They use your tools, follow your processes and work hours that match your time zone.",
    ],
    included: [
      { title: "Customer support agents", text: "People who answer your customers by phone, email or chat, using your scripts, help desk and tone of voice." },
      { title: "Operations and back-office staff", text: "Specialists for data entry, order handling, billing support, document processing and reporting." },
      { title: "Analysts and researchers", text: "Data quality, market research and financial research roles for work that needs judgment as well as speed." },
      { title: "Developers and technical staff", text: "Web, CRM and automation skills added to your engineering team, working from your backlog." },
    ],
    steps: [
      { title: "Define the role", text: "You share the tasks, tools, hours and skill level. We turn that into a role description and agree how performance will be judged." },
      { title: "Select the people", text: "We shortlist candidates against that description, and the team is confirmed before onboarding begins." },
      { title: "Set up and train", text: "We prepare workstations, access rights and NDAs. Your team or ours leads training on your process." },
      { title: "Run and adjust", text: "The team starts with a controlled workload. Volume and headcount change as results become steady." },
    ],
    metrics: [
      { name: "Time to productivity", meaning: "How long a new team member takes to reach your normal output." },
      { name: "Output per person", meaning: "Completed work against the target agreed for the role." },
      { name: "Quality score", meaning: "Share of reviewed work that meets your standard." },
      { name: "Attendance and retention", meaning: "Whether you keep the same trained people over time." },
    ],
    goodFit: [
      "You have steady, full-time work for at least one role",
      "You want to direct priorities yourself",
      "Local hiring is too slow or too expensive for the role",
    ],
    poorFit: [
      "The work is a one-time project with a fixed end",
      "Nobody on your side can answer questions or set priorities",
      "The role must be done on site or needs a local license",
    ],
    faqs: [
      { question: "How is a dedicated team different from hiring freelancers?", answer: "A dedicated team works only for you, full time, from a managed office with supervision and access control. Freelancers usually split their time between clients, use their own equipment and manage themselves. Freelancers suit short tasks. A dedicated team suits ongoing work." },
      { question: "Who manages the offshore team day to day?", answer: "You set priorities and decide what good work looks like. Velantrio handles attendance, HR, IT, the workplace and daily supervision. The split of responsibilities is agreed before the team starts." },
      { question: "How long does it take to set up an offshore team?", answer: "Velantrio plans for 5 to 14 business days. Specialised roles, larger teams or slow system access can extend that." },
      { question: "Can the team work in my time zone?", answer: "Yes. The Mohali center runs around the clock, so shifts can be aligned with US, UK, European or Asia-Pacific business hours." },
    ],
    related: ["bpo", "digital-operations", "web-crm"],
    relatedPosts: ["bpo-vs-in-house-operations-cost-and-risk-comparison", "outsourcing-scale-startup-2026"],
  },
  bpo: {
    metaTitle: "BPO Services for UK Businesses, Mohali",
    metaDescription:
      "BPO services from Mohali, India for UK and international businesses: customer support, back-office and KPO. See pricing models, a sample SLA and FAQs.",
    question: "What is business process outsourcing (BPO)?",
    answer: [
      "Business process outsourcing (BPO) means paying an outside company to run a business process for you, such as customer support, data entry or loan paperwork. The provider supplies the people, supervision and quality checks, and is measured against agreed service levels.",
      "Velantrio provides voice, non-voice and back-office BPO from Mohali, India. It works with businesses in the UK and other markets, and also provides knowledge process outsourcing (KPO), which covers research and analysis.",
    ],
    included: [
      { title: "Voice support", text: "Inbound calls such as customer questions and order help, and outbound calls such as follow-ups, reminders and surveys." },
      { title: "Email and live chat", text: "Written support handled in your help desk, with clear rules for when a case goes back to your team." },
      { title: "Back-office processing", text: "Data entry, form handling, billing support, and loan and mortgage document work." },
      { title: "KPO and research", text: "Market research, company research and financial data work that needs analysis and not only processing." },
    ],
    steps: [
      { title: "Map the process", text: "We document each step, the volumes, the exceptions and the points where your team must decide." },
      { title: "Agree service levels", text: "Response time, accuracy and reporting are written down before work begins, along with the mutual NDA." },
      { title: "Run a parallel pilot", text: "Our team handles a limited share of real work while your current process continues, so results can be compared." },
      { title: "Move over in stages", text: "Volume shifts once the pilot meets the targets. Daily reports and QA reviews continue after that." },
    ],
    metrics: [
      { name: "First response time", meaning: "How long a customer waits for the first useful reply." },
      { name: "First contact resolution", meaning: "Share of cases solved without a second contact." },
      { name: "QA score", meaning: "Result of reviewing sampled calls and tickets against a checklist." },
      { name: "Turnaround and backlog", meaning: "How quickly back-office items are finished, and how many are waiting." },
    ],
    goodFit: [
      "The process is repeatable and can be written down",
      "Volume is growing, seasonal or runs outside office hours",
      "You can measure whether the work was done well",
    ],
    poorFit: [
      "The process changes every week and has no owner",
      "Volume is too low to keep one person busy",
      "Each case needs a decision only your leadership can make",
    ],
    faqs: [
      { question: "Which processes should a company outsource first?", answer: "Start with work that is high in volume, follows clear rules and has a measurable result. Common first choices are tier 1 customer support, data entry, order processing and CRM cleanup. Keep work that needs strategic decisions in house." },
      { question: "What is the difference between voice and non-voice BPO?", answer: "Voice BPO covers phone work, such as inbound support and outbound calling. Non-voice BPO covers written and back-office work, such as email, live chat, data entry and document processing." },
      { question: "How is quality controlled in outsourced support?", answer: "Calls and tickets are sampled and scored against an agreed checklist. The results are reported, and errors go back into coaching. You should be able to see the scores and challenge them." },
      { question: "Can a UK business send personal data to a BPO provider in India?", answer: "Yes, with the right safeguards. Under UK GDPR, a transfer to a country without UK adequacy regulations usually needs a tool such as the International Data Transfer Agreement (IDTA) or the UK Addendum, plus a transfer risk assessment and a processor contract. Check the current ICO guidance before sharing data." },
      { question: "Does Velantrio offer 24/7 BPO coverage?", answer: "Yes. The delivery center runs 24/7/365 on multiple shifts, so support can cover nights, weekends and holidays where the contract includes them." },
    ],
    related: ["offshore-teams", "data-management", "digital-operations"],
    relatedPosts: ["bpo-vs-in-house-operations-cost-and-risk-comparison", "outsourcing-scale-startup-2026"],
  },
  "it-consulting": {
    metaTitle: "IT Consulting & Technology Solutions",
    metaDescription:
      "IT consulting from Velantrio: process automation, API integration, cloud and security reviews. See what an engagement includes and what you receive.",
    question: "What does an IT consultant do for a growing business?",
    answer: [
      "An IT consultant reviews how your systems support the business, finds what is slow, risky or duplicated, and gives you a prioritised plan to fix it. A good engagement ends with decisions and documents you can use, even if another team does the build.",
      "Velantrio's consulting covers process automation, system integration, cloud infrastructure and security. The same company can then build the changes, or you can take the plan to your own developers.",
    ],
    included: [
      { title: "Process and systems review", text: "A map of the tools you use, how data moves between them, and where people re-enter the same information." },
      { title: "API integration design", text: "A design for connecting your CRM, billing, support and internal tools so records stay in step." },
      { title: "Cloud and performance", text: "A review of hosting, cost, backups and slow points, with changes ranked by effect and effort." },
      { title: "Security review", text: "A check of access rights, account sharing, data storage and transfer, with fixes ordered by risk." },
    ],
    steps: [
      { title: "Listen", text: "We interview the people who use the systems and collect the problems that cost them time." },
      { title: "Review", text: "We look at the systems, integrations and data flows behind those problems." },
      { title: "Recommend", text: "You get a written plan that separates quick fixes from larger projects and explains the trade-offs." },
      { title: "Deliver", text: "We build the approved items, or support your team while they do." },
    ],
    metrics: [
      { name: "Hours of manual work removed", meaning: "Time staff no longer spend copying or checking data by hand." },
      { name: "Error and rework rate", meaning: "How often records have to be corrected after they move between systems." },
      { name: "Uptime and response time", meaning: "Whether systems are available and fast enough for the people using them." },
      { name: "Open security findings", meaning: "Known risks that are still waiting to be fixed." },
    ],
    goodFit: [
      "Staff copy data between tools that do not talk to each other",
      "Systems have become slow or costly as you have grown",
      "You need a technical plan before you commit to a large build",
    ],
    poorFit: [
      "You only need someone to repair laptops or office Wi-Fi",
      "The decision is already made and you only need developers",
      "Nobody can give access to the systems under review",
    ],
    faqs: [
      { question: "What do I receive at the end of an IT consulting project?", answer: "You should receive a written review of your current systems, a prioritised list of changes, and a roadmap showing the order, effort and dependencies. Ask for these deliverables to be named in the proposal." },
      { question: "Should I automate a process or outsource it?", answer: "Automate when the steps follow fixed rules and the data is structured. Outsource when the work needs judgment, conversation or handling of exceptions. Many processes use both: software does the routine steps and people handle the rest." },
      { question: "Can Velantrio work with our existing systems?", answer: "Usually, yes. If a system offers an API, a database connection or a reliable export, it can normally be integrated. The review stage confirms this before any build work is agreed." },
    ],
    related: ["web-crm", "ai-services", "digital-operations"],
    relatedPosts: ["outsourcing-scale-startup-2026"],
  },
  "web-crm": {
    metaTitle: "Web & CRM Development Services",
    metaDescription:
      "Custom web portals, SaaS dashboards and CRM setup for Salesforce, HubSpot and Zoho. See what Velantrio builds, how projects run and which CRM suits you.",
    question: "Do you need a custom CRM or an existing one?",
    answer: [
      "Most companies should start with an existing CRM such as Salesforce, HubSpot or Zoho and customise it. A fully custom CRM makes sense when your process is unusual enough that you would be working around the product every day.",
      "Velantrio does both. We customise and connect Salesforce, HubSpot and Zoho, and we build web applications with Laravel, Node.js and Python/Django.",
    ],
    included: [
      { title: "CRM setup and customisation", text: "Pipelines, fields, permissions, automations and reports shaped around how your sales team works." },
      { title: "CRM integration", text: "Two-way sync between your CRM and your website forms, support desk, billing or internal database." },
      { title: "Web portals and dashboards", text: "Customer portals, admin panels and SaaS dashboards with role-based access." },
      { title: "REST APIs", text: "Documented APIs that let your own tools and partners exchange data safely." },
    ],
    steps: [
      { title: "Scope", text: "We agree who the users are, what they need to do, and what the first release will leave out." },
      { title: "Design", text: "You review screens and the data structure before development, when changes are still cheap." },
      { title: "Build in short cycles", text: "Working software is shown regularly so you can correct direction early." },
      { title: "Launch and support", text: "Data is migrated and checked, users are trained, and fixes continue after go-live." },
    ],
    metrics: [
      { name: "User adoption", meaning: "Share of the team that uses the system for its daily work." },
      { name: "Lead response time", meaning: "How long a new lead waits before someone is assigned and replies." },
      { name: "Data completeness", meaning: "Share of records with the fields your reports depend on." },
      { name: "Page speed", meaning: "How quickly key screens load for real users." },
    ],
    goodFit: [
      "Leads are tracked in spreadsheets and some get lost",
      "Your CRM is in place but the team avoids using it",
      "Customers or partners need a portal to serve themselves",
    ],
    poorFit: [
      "A standard product already does what you need",
      "You want a simple brochure site with no logins or data",
      "There is nobody who can decide on requirements",
    ],
    faqs: [
      { question: "Which CRM is best: Salesforce, HubSpot or Zoho?", answer: "It depends on complexity and budget. Salesforce suits larger teams with complex processes and someone to administer it. HubSpot suits teams that want marketing and sales in one place with little setup. Zoho suits smaller budgets and companies already using other Zoho apps." },
      { question: "Can you move our data from one CRM to another?", answer: "Yes. A safe migration cleans duplicates first, maps each field, runs a test import, and compares record counts before the switch. Cleaning before the move is cheaper than cleaning afterwards." },
      { question: "Which technologies does Velantrio use for web development?", answer: "Velantrio builds web platforms with Laravel, Node.js and Python/Django, and works with Salesforce, HubSpot and Zoho on the CRM side." },
      { question: "How long does a CRM project take?", answer: "It depends on the number of users, integrations and records to migrate. Basic configuration is much faster than a project with custom integrations. The scope stage produces a timeline before you commit." },
    ],
    related: ["it-consulting", "data-management", "ai-services"],
    relatedPosts: ["how-tele-data-validation-reduces-bounce-rates-and-wasted-sales-calls"],
  },
  "digital-operations": {
    metaTitle: "Digital Operations & Back-Office Support",
    metaDescription:
      "Outsourced digital operations from India: back-office admin, billing support, freight tracking, dispatch and catalog work, run to written procedures.",
    question: "What are digital operations support services?",
    answer: [
      "Digital operations support is the daily online work that keeps a business moving: updating records, processing documents, tracking shipments, maintaining product listings and preparing reports. It is usually routine, but mistakes and delays show up quickly.",
      "Velantrio runs this work from Mohali, India, using written procedures (SOPs) and a daily KPI scorecard so you can see what was done.",
    ],
    included: [
      { title: "Back-office administration", text: "Data entry, document processing, inbox handling, scheduling and routine reporting." },
      { title: "Billing support", text: "Preparing invoices, matching them to orders, and flagging differences for your finance team." },
      { title: "Freight and dispatch coordination", text: "Tracking loads, updating shipment status, and contacting carriers when something is late." },
      { title: "Catalog operations", text: "Creating and updating product listings, checking attributes and keeping prices and stock data current." },
    ],
    steps: [
      { title: "List the tasks", text: "We record what is done each day and week, by whom, and in which system." },
      { title: "Write the SOPs", text: "Each task gets a short procedure, including what to do when something is unusual." },
      { title: "Shadow and test", text: "Our team does the tasks alongside yours until results match." },
      { title: "Operate and report", text: "Work runs to the procedure, and a daily scorecard shows volume, errors and open items." },
    ],
    metrics: [
      { name: "On-time completion", meaning: "Share of tasks finished by the agreed cut-off." },
      { name: "Error rate", meaning: "Items that needed correction, as a share of items checked." },
      { name: "Open exceptions", meaning: "Unusual cases waiting for a decision, and how old they are." },
      { name: "Volume handled", meaning: "Items completed per day compared with the forecast." },
    ],
    goodFit: [
      "Skilled staff spend hours each day on admin",
      "Shipments or orders need attention outside your office hours",
      "Tasks are routine but too varied for simple software",
    ],
    poorFit: [
      "The work needs someone physically at your site",
      "Tasks take only an hour or two a week",
      "The steps are fully rule-based and could be automated instead",
    ],
    faqs: [
      { question: "How is digital operations support different from a virtual assistant?", answer: "A virtual assistant is usually one person helping one manager with mixed tasks. Digital operations support is a supervised team running defined processes, with written procedures, quality checks and cover when someone is away." },
      { question: "Do we need written procedures before we outsource?", answer: "No, but someone who knows the work must be available to explain it. Writing the procedures together is part of onboarding, and you keep a clear record of how your own process works." },
      { question: "Can you provide overnight freight tracking for US companies?", answer: "Yes. The center runs around the clock, so a team in India can track loads, update statuses and escalate delays during US evenings, nights and weekends." },
    ],
    related: ["bpo", "offshore-teams", "ai-services"],
    relatedPosts: ["bpo-vs-in-house-operations-cost-and-risk-comparison"],
  },
  "ai-services": {
    metaTitle: "AI Solutions & Workflow Automation",
    metaDescription:
      "AI chatbots, document processing, LLM integrations and workflow automation with human review. See where AI helps, where it does not, and how to start.",
    question: "What can AI automate in a business today?",
    answer: [
      "AI works well for sorting requests, drafting replies, pulling data out of documents, searching company knowledge and passing routine work between systems. It is less reliable when a wrong answer is costly and nobody checks it, which is why important steps need human review.",
      "Velantrio designs, connects and manages these systems, and keeps a person in charge of sensitive or uncertain cases.",
    ],
    included: [],
    steps: [],
    metrics: [
      { name: "Accuracy on real cases", meaning: "Share of AI outputs a reviewer accepts without changes." },
      { name: "Escalation rate", meaning: "How often the system hands a case to a person, and whether it was right to." },
      { name: "Handling time", meaning: "Time per case before and after automation, including the review step." },
      { name: "Cost per case", meaning: "Total running cost divided by cases completed, compared with the manual process." },
    ],
    goodFit: [
      "Staff answer the same questions many times a day",
      "Information arrives as PDFs, forms or emails and is typed in by hand",
      "You have approved documents or data the system can rely on",
    ],
    poorFit: [
      "A wrong answer could cause harm and there is no review step",
      "The source information is out of date or contradictory",
      "A simple rule or form would solve the problem",
    ],
    faqs: [
      { question: "How do you stop an AI chatbot from giving wrong answers?", answer: "You cannot remove the risk completely, but you can control it. Limit the chatbot to approved sources, have it show where an answer came from, let it say it does not know, and pass uncertain or sensitive questions to a person. Then review real conversations regularly." },
      { question: "What is human-in-the-loop AI?", answer: "Human-in-the-loop means a person checks or approves AI output at set points in the process. The AI does the first pass, such as drafting a reply or extracting invoice fields, and a person confirms it before it has any effect." },
      { question: "What is the best first AI project for a small business?", answer: "Pick one frequent, low-risk task with a clear right answer, such as sorting incoming emails or extracting fields from a standard form. Measure the manual process first so you can tell whether the AI version is better." },
      { question: "Can AI connect to our CRM and other tools?", answer: "Yes, if those tools offer an API or a reliable export. Velantrio connects AI systems to CRMs, databases, support platforms and custom applications, with permissions that limit what the AI can read or change." },
    ],
    related: ["it-consulting", "web-crm", "bpo"],
    relatedPosts: [],
  },
  "data-management": {
    metaTitle: "Tele Data Validation Services in India",
    metaDescription:
      "Tele data validation, CRM deduplication and enrichment from Mohali, India. See what gets checked, how batches are reported and what you need to send.",
    question: "What is tele data validation?",
    answer: [
      "Tele data validation is the process of confirming contact records by phone and by cross-checking other sources. It shows which numbers work, whether the person still holds the role, and whether company and address details are correct, before your sales or service team uses the list.",
      "Velantrio combines automated checks with two layers of human verification. Results are measured per batch and reported daily.",
    ],
    included: [
      { title: "Phone and contact verification", text: "Checking number format and whether the line connects, then confirming the contact and job role." },
      { title: "Address and company checks", text: "Comparing business names, addresses and other details against current records." },
      { title: "CRM deduplication", text: "Finding records that describe the same person or company and merging them under rules you approve." },
      { title: "Data enrichment", text: "Filling in missing fields, such as industry, role or location, so lists can be segmented." },
    ],
    steps: [
      { title: "Send a sample", text: "You share a small batch and tell us which fields matter most and what counts as valid." },
      { title: "Agree the rules", text: "We define each status, such as verified, wrong number or no answer, so results mean the same thing to everyone." },
      { title: "Validate and review", text: "Automated checks run first, an analyst verifies the record, and a second reviewer audits the batch." },
      { title: "Return the data", text: "You get the updated file or CRM update, with a report of what changed and what could not be confirmed." },
    ],
    metrics: [
      { name: "Valid record rate", meaning: "Share of the batch confirmed as usable." },
      { name: "Audit accuracy", meaning: "Share of re-checked records where the second reviewer agrees." },
      { name: "Unreachable rate", meaning: "Records that could not be confirmed after the agreed number of attempts." },
      { name: "Duplicate rate", meaning: "Share of records that repeat a person or company already on file." },
    ],
    goodFit: [
      "Sales reps complain about wrong numbers or people who have left",
      "Emails bounce or mail is returned",
      "You are about to migrate to a new CRM or launch a campaign",
    ],
    poorFit: [
      "The list was collected without a lawful basis for contact",
      "You only need email syntax checks, which software does cheaply",
      "Nobody will maintain the data after it is cleaned",
    ],
    faqs: [
      { question: "What is the difference between data validation, cleansing and enrichment?", answer: "Validation confirms whether a record is correct. Cleansing fixes or removes records that are wrong, duplicated or badly formatted. Enrichment adds information that was missing. Most projects do them in that order." },
      { question: "How often should CRM data be validated?", answer: "Validate before any large campaign or CRM migration, and clean active records on a regular schedule. Contact data goes out of date as people change jobs, so a one-time cleanup does not last." },
      { question: "Is software enough to validate phone numbers?", answer: "Software can check the format of a number and often whether the line is active. It cannot confirm that the person you want still answers it or still holds the role. That needs a human call or check." },
      { question: "What do you need from us to start?", answer: "A sample file, a list of the fields that matter, your definition of a valid record, and any rules about when and how contacts may be called. Files are exchanged over encrypted channels under a mutual NDA." },
    ],
    related: ["bpo", "web-crm", "ai-services"],
    relatedPosts: ["how-tele-data-validation-reduces-bounce-rates-and-wasted-sales-calls", "tele-data-validation-modern-sales"],
  },
};
