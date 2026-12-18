import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Lock,
  ShieldCheck,
} from 'lucide-react'
import { FadeUpSlow, FloatCard, FloatSlow, HeroReveal } from '@/components/motion-primitives'

export const metadata: Metadata = {
  title: 'IT & Tech Staffing',
  description:
    'Enterprise IT staffing across Cloud & DevOps, Full-Stack Engineering, AI/Data Science, ERP/SAP, and Cybersecurity with a 4-stage technical vetting process.',
}

const techDomains = [
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    description:
      'Architects and platform engineers who modernize infrastructure, automate CI/CD pipelines, and optimize multi-cloud reliability.',
    roles: [
      'AWS / Azure / GCP Solutions Architect',
      'Kubernetes & Platform Engineer',
      'Site Reliability Engineer (SRE)',
      'Terraform & Infrastructure Automation Lead',
    ],
  },
  {
    title: 'Full-Stack Engineering',
    icon: Code2,
    description:
      'Product-minded software engineers fluent in modern frontend frameworks, distributed microservices, and high-throughput APIs.',
    roles: [
      'Senior React / Next.js / TypeScript Engineer',
      'Java Spring Boot & Microservices Developer',
      'Python / Node.js Backend Architect',
      'Staff Software Engineer & Tech Lead',
    ],
  },
  {
    title: 'AI & Data Science',
    icon: BrainCircuit,
    description:
      'Applied machine learning specialists, LLM engineers, and data platform architects turning enterprise data into production intelligence.',
    roles: [
      'Generative AI & LLM Engineer',
      'Senior Machine Learning Scientist',
      'Snowflake / Databricks Data Engineer',
      'MLOps & Data Platform Architect',
    ],
  },
  {
    title: 'ERP & SAP',
    icon: Database,
    description:
      'Functional and technical consultants guiding S/4HANA migrations, Workday rollouts, and enterprise resource integrations.',
    roles: [
      'SAP S/4HANA FICO / MM / SD Consultant',
      'SAP ABAP & BTP Integration Architect',
      'Oracle NetSuite & Fusion Functional Lead',
      'Workday & ServiceNow Implementation Specialist',
    ],
  },
  {
    title: 'Cybersecurity',
    icon: Lock,
    description:
      'Security engineers, cloud governance leads, and SOC specialists safeguarding enterprise networks, data, and compliance posture.',
    roles: [
      'Cloud Security Architect (AWS / Azure)',
      'SOC 2 / ISO 27001 / HIPAA Compliance Lead',
      'IAM & Zero-Trust Security Engineer',
      'Penetration Tester & Incident Response Lead',
    ],
  },
]

const vettingStages = [
  {
    stage: 'Stage 01',
    title: 'Role Calibration & Architecture Mapping',
    description:
      'We partner with your engineering leaders to map exact tech stack depth, system scale, and team dynamics before sourcing begins.',
  },
  {
    stage: 'Stage 02',
    title: 'Technical & Coding Assessment',
    description:
      'Hands-on evaluation of algorithmic problem-solving, code quality, cloud architecture, and production debugging skills.',
  },
  {
    stage: 'Stage 03',
    title: 'Domain & System Design Interview',
    description:
      'Peer-level technical review covering scalability, security trade-offs, communication clarity, and real-world project ownership.',
  },
  {
    stage: 'Stage 04',
    title: 'Executive Fit & Compliance Verification',
    description:
      'Structured reference checks, work authorization verification, and compensation alignment so every shortlisted candidate is ready to start.',
  },
]

export default function ItStaffingPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Split Hero Banner with Floating Photo */}
      <section className="bg-navy-grid text-white py-16 lg:py-20 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <HeroReveal className="lg:col-span-7 space-y-6" duration={0.95}>
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  IT &amp; Tech Staffing
                </span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                Engineering &amp; Technology Talent Vetted for{' '}
                <span className="text-[#D4AF37]">Production Impact</span>
              </h1>
              <p className="text-[17px] lg:text-[18px] leading-[1.7] text-slate-200">
                From Cloud &amp; DevOps architects to Generative AI engineers and SAP S/4HANA
                specialists, Elvarqon delivers pre-vetted technology professionals across the US
                and India within 48 hours.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  href="/contact?tab=hire&domain=IT+%26+Technology"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shadow-lg"
                >
                  Request IT Talent
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#vetting"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-heading font-semibold text-[15px] transition-colors"
                >
                  See 4-Stage Vetting
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal className="lg:col-span-5" delay={0.2} duration={1.0}>
              <FloatSlow amplitude={10} duration={6.6}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/45 shadow-2xl bg-[#0F2342]">
                  <Image
                    src="/images/it-engineering.jpg"
                    alt="Software engineers and cloud architects collaborating in a glass tech office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </FloatSlow>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Core Tech Practices & Sample Roles */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              Core Technical Practices
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              Five Specialized Verticals &amp; Sample Roles Hired
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto mt-4" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {techDomains.map((domain, index) => {
              const Icon = domain.icon
              return (
                <FloatCard
                  key={domain.title}
                  delay={index * 0.08}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/40 shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-[22px] font-bold text-[#091526] leading-snug">
                        {domain.title}
                      </h3>
                    </div>

                    <p className="text-[16px] leading-[1.7] text-slate-600 mb-5">
                      {domain.description}
                    </p>

                    <div className="border-t border-slate-100 pt-4 mb-5">
                      <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0F2342] mb-3">
                        Sample Roles Hired
                      </div>
                      <ul className="space-y-2">
                        {domain.roles.map((role) => (
                          <li
                            key={role}
                            className="flex items-center gap-2.5 text-[15px] text-slate-700 font-medium"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#D4AF37] shrink-0"
                              aria-hidden="true"
                            />
                            {role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={`/contact?tab=hire&domain=${encodeURIComponent(domain.title)}`}
                    className="inline-flex items-center gap-2 font-heading font-bold text-[15px] text-[#091526] hover:text-[#B89225] transition-colors pt-4 border-t border-slate-100"
                  >
                    Inquire for {domain.title} Roles
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  </Link>
                </FloatCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4-Stage Technical Vetting Process */}
      <section id="vetting" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              Quality Assurance
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              Our 4-Stage Technical Vetting Process
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto my-4" aria-hidden="true" />
            <p className="text-[17px] leading-[1.7] text-slate-600 mb-0">
              We never forward unscreened keyword matches. Every candidate passes four
              structured gates before reaching your hiring panel.
            </p>
          </FadeUpSlow>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vettingStages.map((step, index) => (
              <FloatCard
                key={step.stage}
                delay={index * 0.08}
                className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-colors duration-300"
              >
                <span className="inline-block px-3 py-1 rounded-md bg-[#091526] text-[#D4AF37] font-heading text-xs font-bold uppercase tracking-widest mb-4">
                  {step.stage}
                </span>
                <h3 className="font-heading text-[20px] font-bold text-[#091526] mb-2.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.68] text-slate-600 mb-0">
                  {step.description}
                </p>
              </FloatCard>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Specific Inquiry CTA */}
      <section className="py-16 lg:py-20 bg-[#091526] text-white">
        <FadeUpSlow className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Role-Specific Requisition
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white">
              Need a Cloud Architect, AI Engineer, or Full-Stack Lead?
            </h2>
            <p className="text-[17px] leading-[1.7] text-slate-300 mb-0">
              Share your technical requirements and target timeline. Our IT delivery leads will
              deliver a calibrated shortlist within 48 hours.
            </p>
          </div>

          <Link
            href="/contact?tab=hire&domain=IT+%26+Technology"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shrink-0 shadow-lg"
          >
            Submit IT Requisition
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </FadeUpSlow>
      </section>
    </div>
  )
}
