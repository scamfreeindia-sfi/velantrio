import type { FaqItem } from "../Components/site/Faq";

interface TitledText {
  title: string;
  text: string;
}

export interface MohaliPage {
  slug: string;
  /** Short name used in links and breadcrumbs. */
  name: string;
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  question: string;
  answer: string[];
  servicesTitle: string;
  services: TitledText[];
  /** Questions a buyer should put to any provider, including Velantrio. */
  chooseTitle: string;
  choose: TitledText[];
  localTitle: string;
  localText: string;
  faqs: FaqItem[];
  /** The main service page, which covers pricing models and sample service levels. */
  more: { href: string; label: string };
}

export const mohaliPath = (slug: string) => `/mohali/${slug}/`;

export const mohaliPages: MohaliPage[] = [
  {
    slug: "bpo-company",
    name: "BPO Company in Mohali",
    serviceType: "Business Process Outsourcing",
    metaTitle: "BPO Company in Mohali",
    metaDescription:
      "Velantrio is a BPO company in Sector 83, Mohali. Voice, email and chat support, back-office work and tele data validation, with a pilot before full handover.",
    heading: "BPO company in Mohali for customer support and back-office work",
    subtitle:
      "Hand over calls, emails, chats and daily processing to a supervised team working from Sector 83, Mohali.",
    question: "What does a BPO company in Mohali do?",
    answer: [
      "A BPO company runs a business process for you from its own office, using its own staff and supervisors. You agree the service levels, and the provider reports against them.",
      "Velantrio does this from JLPL Industrial Area in Sector 83, Mohali. The center works in shifts around the clock, so the same office can cover Indian business hours or the working day in the UK, US and Asia-Pacific.",
    ],
    servicesTitle: "BPO services we run from Mohali",
    services: [
      { title: "Inbound calls", text: "Customer questions, order help and first-line support, with clear rules for passing a call to your team." },
      { title: "Outbound calls", text: "Follow-ups, reminders, surveys and appointment calls to contacts you have permission to call." },
      { title: "Email and live chat", text: "Written support handled inside your help desk, in your tone of voice." },
      { title: "Back-office processing", text: "Data entry, forms, billing support, and loan and mortgage documents." },
      { title: "Tele data validation", text: "Calling and cross-checking contact records so your sales team works from a list it can trust." },
      { title: "Order and dispatch support", text: "Updating orders, tracking shipments and chasing late deliveries." },
    ],
    chooseTitle: "How do you choose a BPO company in Mohali?",
    choose: [
      { title: "Visit the office", text: "Ask to see the floor where your work will be done, in person or on a video call, before you sign." },
      { title: "Ask for a pilot", text: "Run a small share of real work alongside your current process and compare the results." },
      { title: "Get service levels in writing", text: "Response time, accuracy and reporting should be in the contract, along with what happens when a target is missed." },
      { title: "Check data access", text: "Ask who can see your customer data, how access is removed, and whether an NDA is signed first." },
    ],
    localTitle: "See where your BPO team works",
    localText:
      "Our delivery center is in JLPL Industrial Area, Sector 83, Mohali, next to Chandigarh. Contact us to arrange a visit or a video walkthrough.",
    faqs: [
      { question: "Where is Velantrio's BPO office in Mohali?", answer: "The office is at Plot No. I-36, Sector 83, JLPL Industrial Area, Sahibzada Ajit Singh Nagar (Mohali), Punjab 140306." },
      { question: "Do you work with local businesses in Mohali and Chandigarh?", answer: "Yes. Velantrio works with businesses in India as well as international clients. Being nearby makes it easier to visit, train the team in person and review the work together." },
      { question: "How much does a BPO company in Mohali charge?", answer: "It depends on the number of people, their skill level, the hours covered and the volume. Common models are a monthly fee per person, a price per transaction or an hourly rate. Velantrio quotes each project individually." },
      { question: "Is Velantrio hiring for BPO jobs in Mohali?", answer: "Open roles are listed on the Careers page of this website. If nothing there matches your experience, you can still send your details to info@velantrio.com." },
    ],
    more: { href: "/services/bpo", label: "BPO pricing and sample SLA" },
  },
  {
    slug: "kpo-company",
    name: "KPO Company in Mohali",
    serviceType: "Knowledge Process Outsourcing",
    metaTitle: "KPO Company in Mohali",
    metaDescription:
      "KPO services from Mohali: market research, company research, financial data work and reporting. See how KPO differs from BPO and how each project is checked.",
    heading: "KPO company in Mohali for research and analysis",
    subtitle:
      "Get market, company and financial research from analysts in Mohali, delivered with sources you can check.",
    question: "What is knowledge process outsourcing (KPO)?",
    answer: [
      "Knowledge process outsourcing means giving an outside team work that needs analysis and judgment, such as researching a market or preparing financial data. You pay for a finding you can use, not only for a completed task.",
      "Velantrio's KPO work is done in Mohali. Each project starts with a written brief that sets the question, the sources allowed and the format you want back.",
    ],
    servicesTitle: "KPO services we provide from Mohali",
    services: [
      { title: "Market research", text: "Market size, competitors, pricing and customer segments, drawn from sources named in the report." },
      { title: "Company research", text: "Profiles of prospects, suppliers or partners: what they do, who runs them and recent changes." },
      { title: "Financial data work", text: "Collecting figures from published accounts, putting them in one format and preparing comparisons for your analysts." },
      { title: "Data analysis and reporting", text: "Turning raw exports into regular reports, with notes on gaps and unusual results." },
    ],
    chooseTitle: "How do you check the quality of KPO work?",
    choose: [
      { title: "Start with a question you know", text: "Give the provider a small task you have already answered, and compare the two results." },
      { title: "Ask for sources", text: "Each important figure should show where it came from and when it was collected." },
      { title: "Separate fact from opinion", text: "Estimates and assumptions should be marked, so you can decide how far to rely on them." },
      { title: "Agree who reviews", text: "A second person should check the work before it reaches you. Ask who that is." },
    ],
    localTitle: "Work with analysts in Mohali",
    localText:
      "Research teams work from our Sector 83 office under a clean-desk policy, role-based access and a mutual NDA. That matters when a project involves plans you have not announced.",
    faqs: [
      { question: "What is the difference between BPO and KPO?", answer: "BPO covers repeatable work with clear rules, such as customer support and data entry. KPO covers work that needs analysis or subject knowledge, such as market and financial research. BPO is usually judged on speed and accuracy, and KPO on how useful and well supported the findings are." },
      { question: "Does Velantrio give investment, legal or tax advice?", answer: "No. Velantrio collects, organizes and analyzes information. Decisions, and any advice that needs a license, stay with you and your professional advisers." },
      { question: "Can we start with one research project?", answer: "Yes. A single project with a fixed scope is a good first test. If the need is regular, it can become a dedicated analyst or a monthly report." },
      { question: "What should a KPO brief include?", answer: "Include the decision you need to make, the questions to answer, the countries or sectors covered, sources to use or avoid, the format you want and the deadline." },
    ],
    more: { href: "/services/offshore-teams", label: "Hire a dedicated analyst" },
  },
  {
    slug: "it-services",
    name: "IT Services in Mohali",
    serviceType: "IT Services",
    metaTitle: "IT Services Company in Mohali",
    metaDescription:
      "IT services in Mohali: web applications, CRM setup, API integration, cloud and security reviews. See what we build, what we do not do and how projects run.",
    heading: "IT services company in Mohali for web, CRM and integration",
    subtitle:
      "Build web applications, set up your CRM and connect the systems your team uses every day.",
    question: "Which IT services does Velantrio provide in Mohali?",
    answer: [
      "Velantrio builds web applications, customizes CRMs, connects business systems and reviews cloud and security setups. Consulting and development sit in one company, so the people who plan a change can also deliver it.",
      "We do not repair laptops, sell hardware or run office networks. If that is what you need, a local IT support shop is a better choice.",
    ],
    servicesTitle: "What we build and manage",
    services: [
      { title: "Web application development", text: "Customer portals, admin panels and dashboards built with Laravel, Node.js or Python/Django." },
      { title: "CRM setup", text: "Salesforce, HubSpot or Zoho configured around how your sales team works, with data moved across." },
      { title: "API integration", text: "Connections between your website, CRM, billing and support tools, so nobody types the same data twice." },
      { title: "Cloud review", text: "A check of hosting, cost, backups and slow points, with fixes ranked by effect and effort." },
      { title: "Security review", text: "A check of access rights, shared accounts and data storage, with the highest risks first." },
      { title: "Support after launch", text: "Fixes, updates and small improvements once the system is in use." },
    ],
    chooseTitle: "What should you ask an IT company in Mohali?",
    choose: [
      { title: "Who owns the code?", text: "Ownership of code, designs and accounts should be written into the contract before work begins." },
      { title: "What is left out?", text: "A clear proposal lists what the first release will not include, as well as what it will." },
      { title: "How will we see progress?", text: "Ask to see working software regularly, not only status reports." },
      { title: "What happens after launch?", text: "Agree response times, support costs and who keeps the hosting and domain logins." },
    ],
    localTitle: "Meet the team in Mohali",
    localText:
      "Early design decisions are often easier in one room. Businesses in Mohali, Chandigarh and Panchkula can contact us to arrange a meeting at our Sector 83 office.",
    faqs: [
      { question: "Do you build websites for small businesses in Mohali?", answer: "We focus on web applications, portals and CRM projects, where users log in or data moves between systems. For a simple brochure site, a website builder or freelancer may cost less." },
      { question: "Which technologies do you use?", answer: "We use Laravel, Node.js and Python/Django for web applications, and work with Salesforce, HubSpot and Zoho for CRM." },
      { question: "How much does a software project cost?", answer: "The cost depends on the number of screens, user types, integrations and the data to be moved. Projects with a clear scope can have a fixed price. Work that is likely to change is billed on time used." },
      { question: "Can you take over a system another developer built?", answer: "Often, yes. We would first review the code, hosting and documentation, and tell you whether it makes sense to continue with it or rebuild parts of it." },
    ],
    more: { href: "/services/web-crm", label: "Web and CRM development" },
  },
  {
    slug: "ai-solutions",
    name: "AI Solutions in Mohali",
    serviceType: "AI Solutions",
    metaTitle: "AI Solutions Company in Mohali",
    metaDescription:
      "AI solutions in Mohali: chatbots, document processing and workflow automation with human review. See practical use cases and how to start with a small pilot.",
    heading: "AI solutions company in Mohali for everyday business tasks",
    subtitle:
      "Use AI to answer routine questions, read documents and move work between systems, with a person checking what matters.",
    question: "What can an AI company do for a local business?",
    answer: [
      "An AI company finds the repetitive work in your business, builds a tool to handle it and connects that tool to the systems you already use. Good first projects are small, frequent and easy to check.",
      "Velantrio builds these tools in Mohali. We also run outsourced support and back-office work, so when AI should not handle a case alone, a trained person can.",
    ],
    servicesTitle: "AI solutions we build",
    services: [
      { title: "Customer service chatbots", text: "Answers from your approved information, and a handover to a person when the bot is unsure." },
      { title: "Document processing", text: "Reading invoices, forms and PDFs, pulling out the fields you need and flagging anything unclear." },
      { title: "Lead sorting", text: "Reading new enquiries, adding them to your CRM and sending each one to the right person." },
      { title: "Internal knowledge search", text: "A search tool that lets staff ask questions about your policies, manuals and past work." },
    ],
    chooseTitle: "Where could a business in Mohali start with AI?",
    choose: [
      { title: "Manufacturers and suppliers", text: "Read purchase orders and invoices, and prepare the entries for a person to approve." },
      { title: "Clinics", text: "Answer questions about timings and appointments. Medical questions go straight to staff." },
      { title: "Property businesses", text: "Sort enquiries by budget and location, so the sales team calls the best matches first." },
      { title: "Schools and institutes", text: "Answer admission and fee questions from your published information, including after hours." },
    ],
    localTitle: "Plan your first AI project with us",
    localText:
      "Bring one task that takes your team too long. At our Sector 83 office or on a call, we can look at the steps and tell you whether AI, a simple rule or a person is the best fit.",
    faqs: [
      { question: "How much does an AI chatbot cost in Mohali?", answer: "The cost depends on how much information it uses, which systems it connects to and how many conversations it handles. There is a build cost and a running cost, because AI usage fees rise with volume. A fixed-price pilot is a sensible way to start." },
      { question: "Will AI replace our staff?", answer: "It usually replaces tasks, not whole jobs. AI handles the repetitive first step, and your staff deal with exceptions, decisions and customers who need a person." },
      { question: "What do we need before starting an AI project?", answer: "You need one clear task, examples of how it is done today, up-to-date source information and someone who can judge whether the results are right." },
      { question: "Is our business data safe with AI tools?", answer: "It depends on how the tool is set up. Agree which data the AI may read, which provider processes it, how long it is kept and who has access. Velantrio settles these points before connecting any system." },
    ],
    more: { href: "/ai-solutions", label: "How our AI projects work" },
  },
];
