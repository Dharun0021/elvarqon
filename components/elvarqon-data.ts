export const MEDIA = {
  heroArch:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
  itStaffing:
    "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=85",
  nonItStaffing:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
  usStaffing:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
  aboutOffice:
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
  exec1:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
  exec2:
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
  exec3:
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85",
  sectorFinance:
    "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=900&q=80",
  sectorHealth:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  sectorTech:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  sectorAero:
    "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=900&q=80",
  sectorEnergy:
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
  sectorLogistics:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
};

export const EASE_LUXE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PRACTICES = {
  "it-staffing": {
    id: "it-staffing",
    route: "/services/it-staffing",
    index: "01",
    code: "TECH-US-IN",
    shortTitle: "IT & Technology Staffing",
    formValue: "IT Staffing",
    eyebrow: "Technology Practice",
    headline: "Engineering leaders & specialized technical talent.",
    subcopy:
      "Cloud architects, AI/ML engineers, cybersecurity specialists, and enterprise platform teams built for mission-critical roadmaps.",
    description:
      "From Series B product organizations to Fortune 500 modernization programs, Elvarqon deploys rigorously assessed technology professionals across onshore and India delivery centers.",
    image: MEDIA.itStaffing,
    timeline: "48 hrs",
    timelineLabel: "Avg. Shortlist",
    retention: "96.4%",
    retentionLabel: "12-Month Retention",
    roles: [
      "Cloud & DevOps Architects (AWS, Azure, GCP)",
      "AI / ML & Data Engineering Specialists",
      "Cybersecurity & Zero-Trust Engineers",
      "Full-Stack Product Engineers (React, Node, Go, Python)",
      "Enterprise ERP & SAP / Salesforce Leads",
      "Site Reliability & Platform Engineering",
    ],
    verticals: [
      {
        title: "Cloud, DevOps & Infrastructure",
        desc: "Multi-cloud migration architects, Kubernetes platform engineers, and FinOps leads who turn legacy infrastructure into resilient enterprise systems.",
        tags: ["AWS", "Azure", "Terraform", "Kubernetes"],
      },
      {
        title: "AI, Data & Analytics",
        desc: "Applied machine learning engineers, LLM infrastructure specialists, and modern data warehouse architects driving measurable business intelligence.",
        tags: ["Python", "Snowflake", "Databricks", "GenAI"],
      },
      {
        title: "Cybersecurity & GRC",
        desc: "Application security, IAM, SOC leadership, and compliance engineers protecting regulated financial, healthcare, and SaaS environments.",
        tags: ["Zero Trust", "SIEM", "SOC 2", "AppSec"],
      },
      {
        title: "Enterprise Software & ERP",
        desc: "Full-stack product engineering squads and certified SAP, Oracle, Salesforce, and Workday implementation specialists.",
        tags: ["SAP S/4HANA", "Salesforce", "React", "Java"],
      },
    ],
    slas: [
      { metric: "48 hrs", label: "First Qualified Shortlist" },
      { metric: "92%", label: "Interview-to-Offer Ratio" },
      { metric: "3.2 : 1", label: "Submission-to-Interview" },
      { metric: "96.4%", label: "12-Month Placement Retention" },
    ],
    faqs: [
      {
        q: "How does Elvarqon technically vet engineering candidates?",
        a: "Every candidate clears a structured domain review covering system design, production stack fluency, communication clarity, and enterprise delivery experience before reaching your hiring manager.",
      },
      {
        q: "Can you scale entire engineering pods on short notice?",
        a: "Yes. Through our dual-shore US and India hubs, we regularly assemble 3–15 person squads across cloud, data, and full-stack disciplines within two to three weeks.",
      },
      {
        q: "Do you support both contract and permanent technology hiring?",
        a: "We offer flexible W2, C2C, contract-to-hire, and direct-hire executive search tailored to your program timeline and budget governance.",
      },
    ],
  },
  "non-it-staffing": {
    id: "non-it-staffing",
    route: "/services/non-it-staffing",
    index: "02",
    code: "CORP-EXEC",
    shortTitle: "Non-IT & Corporate Staffing",
    formValue: "Non-IT Staffing",
    eyebrow: "Corporate Practice",
    headline: "Executive & operational talent that anchors the enterprise.",
    subcopy:
      "Strategic search and permanent placement across finance, human resources, legal, supply chain, and executive operations.",
    description:
      "High-performing technology requires equally disciplined corporate leadership. Our consultative recruiters partner with CFOs, COOs, and CHROs to fill pivotal business roles with lasting cultural alignment.",
    image: MEDIA.nonItStaffing,
    timeline: "5–7 Days",
    timelineLabel: "Executive Slate",
    retention: "97.1%",
    retentionLabel: "12-Month Retention",
    roles: [
      "Finance, Accounting & FP&A Leadership",
      "Human Resources, People Ops & TA Directors",
      "Corporate Legal, Risk & Regulatory Counsel",
      "Supply Chain, Procurement & Logistics",
      "Enterprise Sales, RevOps & GTM Leaders",
      "Executive Assistants & Operations Managers",
    ],
    verticals: [
      {
        title: "Finance, Accounting & Audit",
        desc: "Controllers, FP&A directors, treasury leaders, and SOX compliance specialists supporting high-growth and public enterprise reporting.",
        tags: ["FP&A", "CPA", "Treasury", "M&A"],
      },
      {
        title: "Human Resources & Talent",
        desc: "HR Business Partners, Total Rewards leaders, and organizational design specialists scaling distributed workforces across time zones.",
        tags: ["HRBP", "Comp & Ben", "OD", "TA Lead"],
      },
      {
        title: "Legal, Risk & Compliance",
        desc: "Commercial counsel, privacy officers, and enterprise risk professionals navigating multi-jurisdiction regulatory frameworks.",
        tags: ["Commercial Law", "GDPR", "Risk", "Contracts"],
      },
      {
        title: "Operations & Supply Chain",
        desc: "Global sourcing directors, manufacturing ops leads, and procurement analysts strengthening resilient enterprise value chains.",
        tags: ["Logistics", "Sourcing", "Lean Six Sigma", "ERP"],
      },
    ],
    slas: [
      { metric: "5 Days", label: "Curated Executive Slate" },
      { metric: "97.1%", label: "12-Month Retention Rate" },
      { metric: "100%", label: "Structured Reference Vetting" },
      { metric: "18 Days", label: "Avg. Time-to-Accept" },
    ],
    faqs: [
      {
        q: "How do you ensure confidentiality for executive replacements?",
        a: "We conduct discreet, NDA-backed market mapping and blind outreach so sensitive leadership transitions remain completely confidential until your team is ready to engage.",
      },
      {
        q: "What retention guarantees accompany direct-hire placements?",
        a: "Every permanent placement is backed by a comprehensive replacement guarantee and structured 30/60/90-day onboarding check-ins with both client and candidate.",
      },
      {
        q: "Which industries do your corporate recruiters specialize in?",
        a: "Our practice covers Financial Services, Healthcare, Enterprise SaaS, Manufacturing, Retail, and Energy with dedicated domain leads.",
      },
    ],
  },
  "us-staffing": {
    id: "us-staffing",
    route: "/services/us-staffing",
    index: "03",
    code: "US-50-EOR",
    shortTitle: "US Staffing & Workforce Solutions",
    formValue: "US Staffing",
    eyebrow: "North America Practice",
    headline: "Compliant, multi-state workforce solutions across the United States.",
    subcopy:
      "W2, C2C, Contract-to-Hire, and Employer of Record frameworks engineered for speed, statutory precision, and national scale.",
    description:
      "Backed by US onshore account governance and a 24/7 India sourcing engine, Elvarqon delivers rapid, fully compliant contingent and direct staffing across all 50 states.",
    image: MEDIA.usStaffing,
    timeline: "24–48 hrs",
    timelineLabel: "Contingent Fill",
    retention: "99.4%",
    retentionLabel: "Compliance Accuracy",
    roles: [
      "W2, C2C & 1099 Contingent Specialists",
      "Contract-to-Hire Technical & Business Teams",
      "Employer of Record (EOR) & Payroll Services",
      "VMS / MSP Program Support & High-Volume Staffing",
      "Multi-State Background, I-9 & E-Verify Governance",
      "Direct Hire National Executive Search",
    ],
    verticals: [
      {
        title: "W2, C2C & Contract-to-Hire",
        desc: "Flexible engagement structures with rapid onboarding, transparent rate cards, and streamlined conversion pathways to permanent FTE.",
        tags: ["W2 Staffing", "Corp-to-Corp", "C2H", "Direct Hire"],
      },
      {
        title: "Multi-State US Compliance & EOR",
        desc: "Full statutory coverage across all 50 states including I-9 verification, E-Verify, workers' compensation, and ACA-compliant benefits.",
        tags: ["50-State EOR", "I-9 / E-Verify", "W-2 Payroll", "ACA"],
      },
      {
        title: "VMS / MSP Program Delivery",
        desc: "Dedicated program managers accustomed to enterprise vendor management systems, strict SLA scorecards, and tiered MSP governance.",
        tags: ["Fieldglass", "Beeline", "SLA Governance", "VMS"],
      },
      {
        title: "Follow-the-Sun Sourcing Engine",
        desc: "US onshore client directors paired with specialized India technical recruiters ensure requisitions move continuously overnight.",
        tags: ["24/7 Pipeline", "Dual-Shore", "Dedicated AM", "Fast Fill"],
      },
    ],
    slas: [
      { metric: "50 States", label: "Active Compliance Coverage" },
      { metric: "24–48h", label: "Contingent Shortlist SLA" },
      { metric: "99.4%", label: "Audit & Payroll Accuracy" },
      { metric: "14 Days", label: "Avg. Onboarding Cycle" },
    ],
    faqs: [
      {
        q: "Are you compliant to employ W2 consultants in all 50 US states?",
        a: "Yes. Our US operations manage full state tax registrations, workers' compensation, I-9/E-Verify, and ACA-compliant benefit administration nationwide.",
      },
      {
        q: "Do you integrate with enterprise VMS/MSP platforms?",
        a: "Our delivery teams work daily inside SAP Fieldglass, Beeline, Workday VNDLY, and custom enterprise procurement portals.",
      },
      {
        q: "How fast can we receive compliant profiles for urgent US roles?",
        a: "Our follow-the-sun sourcing engine typically delivers an initial vetted shortlist within 24 to 48 hours of requirement calibration.",
      },
    ],
  },
} as const;

export type PracticeData = (typeof PRACTICES)[keyof typeof PRACTICES];

export const INDUSTRIES = [
  {
    index: "01",
    name: "Banking & Financial Services",
    metric: "99.4% Compliance Rate",
    image: MEDIA.sectorFinance,
  },
  {
    index: "02",
    name: "Healthcare & Life Sciences",
    metric: "HIPAA & FDA Compliant Talent",
    image: MEDIA.sectorHealth,
  },
  {
    index: "03",
    name: "Technology & Cloud Infrastructure",
    metric: "Enterprise Scale Vetting",
    image: MEDIA.sectorTech,
  },
  {
    index: "04",
    name: "Aerospace & Defense",
    metric: "Cleared & Specialized Personnel",
    image: MEDIA.sectorAero,
  },
  {
    index: "05",
    name: "Energy & Infrastructure",
    metric: "Capital Project Expertise",
    image: MEDIA.sectorEnergy,
  },
  {
    index: "06",
    name: "Logistics & Supply Chain",
    metric: "Global Logistics Leaders",
    image: MEDIA.sectorLogistics,
  },
];

export const ENGAGEMENT_MODELS = [
  {
    id: "contract",
    index: "01",
    title: "Contract & Staff Augmentation",
    subtitle: "Agile Specialist Capacity",
    desc: "Scale engineering or corporate capacity in days under compliant W2, C2C, or contract-to-hire terms.",
    bullets: [
      "48-hour vetted shortlist",
      "3 to 24-month flexible terms",
      "Direct FTE conversion option",
    ],
    metric: "48h",
    metricLabel: "Typical Shortlist",
  },
  {
    id: "direct",
    index: "02",
    title: "Direct Hire / Permanent Placement",
    subtitle: "Retained & Contingent Search",
    desc: "Targeted executive and core-team search backed by structured vetting and long-term retention.",
    bullets: [
      "96%+ 12-month retention",
      "Full replacement guarantee",
      "Discreet executive search",
    ],
    metric: "96.8%",
    metricLabel: "Retention Rate",
  },
  {
    id: "offshore",
    index: "03",
    title: "Dedicated Offshore & Hybrid Teams",
    subtitle: "India Delivery Excellence",
    desc: "Integrated India engineering pods governed by US onshore leadership and shared SLAs.",
    bullets: [
      "Bengaluru & Hyderabad hubs",
      "Zero entity setup required",
      "US business-hour overlap",
    ],
    metric: "24/7",
    metricLabel: "Dual-Shore Velocity",
  },
];
