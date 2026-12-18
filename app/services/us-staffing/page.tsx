import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Building,
  CheckCircle2,
  FileCheck2,
  MapPin,
  RefreshCw,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { FadeUpSlow, FloatCard, FloatSlow, HeroReveal } from '@/components/motion-primitives'

export const metadata: Metadata = {
  title: 'US Staffing & Workforce Solutions',
  description:
    'Compliant US staffing solutions for American enterprises and partners: W2, Corp-to-Corp (C2C), 1099, Contract-to-Hire, Bench Sales, Relocation Support, and US tax/legal readiness.',
}

const usModels = [
  {
    title: 'W2 Staffing',
    badge: 'Full Employer-of-Record',
    icon: Users,
    description:
      'Elvarqon serves as the legal employer of record, managing federal/state payroll taxes, workers’ compensation, unemployment insurance, and employee benefits.',
    points: [
      'Direct W2 payroll & statutory withholdings',
      'I-9 & E-Verify employment eligibility',
      'Zero co-employment administrative burden',
    ],
  },
  {
    title: 'Corp-to-Corp (C2C)',
    badge: 'B2B Vendor & Partner Network',
    icon: Building,
    description:
      'Seamless B2B contracting with vetted incorporated consultants and tier-1 partner firms, backed by strict MSA/SOW governance and insurance verification.',
    points: [
      'Master Services Agreement (MSA) & SOW execution',
      'Certificate of Insurance (COI) & W-9 validation',
      'Transparent rate cards & consolidated invoicing',
    ],
  },
  {
    title: '1099 Independent Contractors',
    badge: 'Specialized Advisory',
    icon: Scale,
    description:
      'Compliant engagement of independent senior specialists and subject-matter consultants for scoped deliverables and advisory projects.',
    points: [
      'Worker classification & IRS 1099-NEC readiness',
      'Milestone-based SOW & deliverable tracking',
      'Fast onboarding for niche senior experts',
    ],
  },
  {
    title: 'Contract-to-Hire',
    badge: 'Evaluate Before Converting',
    icon: RefreshCw,
    description:
      'Deploy talent on an initial contract term with pre-agreed conversion windows, allowing your managers to validate performance in production.',
    points: [
      '90-to-180 day evaluation flexibility',
      'Clear, pre-negotiated conversion fee schedule',
      'Smooth transition to full-time US payroll',
    ],
  },
  {
    title: 'Bench Sales & Partner Alignment',
    badge: 'Rapid Consultant Deployment',
    icon: CheckCircle2,
    description:
      'Dedicated bench sales and account management connecting pre-vetted, available US consultants with prime vendors, system integrators, and direct clients.',
    points: [
      'Immediate availability across major US hubs',
      'Pre-screened technical profiles & references',
      'Dedicated US-timezone submission desk',
    ],
  },
  {
    title: 'Relocation Support',
    badge: 'Nationwide US Mobility',
    icon: MapPin,
    description:
      'Structured relocation coordination for onsite and hybrid mandates across key US technology and corporate corridors.',
    points: [
      'Coast-to-coast US mobilization support',
      'Clear start-date & travel logistics alignment',
      'Hybrid and onsite transition readiness',
    ],
  },
]

const complianceChecklist = [
  'E-Verify & Form I-9 Employment Eligibility Verification',
  'Federal, State & Local Tax Withholding Readiness (W2 / 1099-NEC)',
  'Master Services Agreements (MSA), NDA & IP Protection Clauses',
  'General Liability, Professional Liability & Workers’ Comp Insurance (COI)',
  'Background Screening & Reference Verification Protocols',
  'Multi-State US Labor Law & Overtime Compliance Alignment',
]

export default function UsStaffingPage() {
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
                  US Staffing &amp; Workforce Solutions
                </span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                Compliant US Workforce Delivery Built for{' '}
                <span className="text-[#D4AF37]">Enterprise Speed</span>
              </h1>
              <p className="text-[17px] lg:text-[18px] leading-[1.7] text-slate-200">
                Engineered specifically for US enterprises, system integrators, and staffing
                partners. We deliver across W2, Corp-to-Corp (C2C), 1099, Contract-to-Hire, Bench
                Sales, and Relocation Support with full tax and legal readiness.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  href="/contact?tab=hire&location=USA"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shadow-lg"
                >
                  Launch US Requisition
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#compliance"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-heading font-semibold text-[15px] transition-colors"
                >
                  View US Compliance Readiness
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal className="lg:col-span-5" delay={0.2} duration={1.0}>
              <FloatSlow amplitude={10} duration={6.6}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/45 shadow-2xl bg-[#0F2342]">
                  <Image
                    src="/images/us-operations.jpg"
                    alt="Modern glass executive office overlooking a US metropolitan skyline at golden hour"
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

      {/* US Engagement & Workforce Models */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              US Workforce Structures
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              Every US Engagement Model Under One Trusted Partner
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto mt-4" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {usModels.map((model, index) => {
              const Icon = model.icon
              return (
                <FloatCard
                  key={model.title}
                  delay={index * 0.08}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/40 shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B89225]">
                        {model.badge}
                      </span>
                    </div>

                    <h3 className="font-heading text-[22px] font-bold text-[#091526] mb-2.5 leading-snug">
                      {model.title}
                    </h3>

                    <p className="text-[16px] leading-[1.7] text-slate-600 mb-5">
                      {model.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-slate-100 pt-4">
                    {model.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[15px] text-[#0F2342] font-medium"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </FloatCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* US Tax & Legal Compliance Readiness */}
      <section id="compliance" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeUpSlow className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
                  Governance &amp; Compliance
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526]">
                US Tax, Legal &amp; Audit Readiness Built In
              </h2>
              <p className="text-[17px] leading-[1.7] text-slate-600">
                Enterprise procurement and legal teams require zero ambiguity. Every US
                placement is backed by standardized documentation, tax compliance, and active
                insurance coverage.
              </p>
              <Link
                href="/contact?tab=hire&location=USA"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#091526] hover:bg-[#0F2342] text-white font-heading font-bold text-[15px] transition-colors"
              >
                Request Vendor Onboarding Packet
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              </Link>
            </FadeUpSlow>

            <FadeUpSlow className="lg:col-span-7" delay={0.14}>
              <FloatSlow amplitude={7} duration={6.6}>
                <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-7 sm:p-9 space-y-3.5 shadow-lg">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                    <FileCheck2 className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
                    <h3 className="font-heading text-[22px] font-bold text-[#091526]">
                      Enterprise US Compliance Framework
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3 pt-1">
                    {complianceChecklist.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200"
                      >
                        <ShieldCheck
                          className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-[15px] font-medium text-[#091526]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FloatSlow>
            </FadeUpSlow>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-[#091526] text-white">
        <FadeUpSlow className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white">
              Scale Your US Workforce With Confidence
            </h2>
            <p className="text-[17px] leading-[1.7] text-slate-300 mb-0">
              Connect with our US staffing desk to discuss W2, C2C, 1099, or Contract-to-Hire
              requirements today.
            </p>
          </div>
          <Link
            href="/contact?tab=hire&location=USA"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shrink-0 shadow-lg"
          >
            Hire US Talent
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </FadeUpSlow>
      </section>
    </div>
  )
}
