import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  HeartPulse,
  Landmark,
  Truck,
  Users,
} from 'lucide-react'
import { FadeUpSlow, FloatCard, FloatSlow, HeroReveal } from '@/components/motion-primitives'

export const metadata: Metadata = {
  title: 'Non-IT & Corporate Staffing',
  description:
    'Enterprise Non-IT & Corporate Staffing across Finance & Accounting, Healthcare & Life Sciences, Supply Chain & Operations, HR, and Executive Search.',
}

const corporateVerticals = [
  {
    title: 'Finance & Accounting',
    icon: Landmark,
    description:
      'CPA-qualified controllers, FP&A leaders, audit specialists, and treasury professionals built for regulatory precision and capital stewardship.',
    roles: [
      'VP of Finance & Corporate Controller',
      'Senior FP&A Manager',
      'Technical Accounting & SOX Compliance Lead',
      'Tax, Audit & Treasury Specialist',
    ],
  },
  {
    title: 'Healthcare & Life Sciences',
    icon: HeartPulse,
    description:
      'Clinical operations directors, regulatory affairs experts, biopharma specialists, and healthcare revenue cycle leaders.',
    roles: [
      'Clinical Trial & Operations Manager',
      'Regulatory Affairs & Quality Assurance Lead',
      'Healthcare Revenue Cycle Director',
      'Medical Billing, Coding & Compliance Analyst',
    ],
  },
  {
    title: 'Supply Chain & Operations',
    icon: Truck,
    description:
      'Global procurement strategists, logistics planners, and manufacturing operations leaders driving resilient, cost-efficient supply chains.',
    roles: [
      'Director of Global Procurement',
      'Supply Chain & Demand Planning Lead',
      'Logistics & Warehouse Operations Manager',
      'Lean Six Sigma & Continuous Improvement Lead',
    ],
  },
  {
    title: 'Human Resources & People Ops',
    icon: Users,
    description:
      'Strategic HR business partners, total rewards specialists, and talent operations leaders shaping high-retention workplace cultures.',
    roles: [
      'HR Business Partner (HRBP)',
      'Compensation, Benefits & Total Rewards Lead',
      'HRIS & People Analytics Manager',
      'Employee Relations & Compliance Director',
    ],
  },
  {
    title: 'Executive Search',
    icon: Award,
    description:
      'Discreet, retained, and priority search for C-suite executives, vice presidents, and board-level functional heads across global markets.',
    roles: [
      'Chief Operating Officer (COO) & CFO',
      'VP of Global Operations & Shared Services',
      'Managing Director & Country Head',
      'Board Advisory & Transformation Leaders',
    ],
  },
]

const corporatePillars = [
  {
    number: '01',
    title: 'Domain-Specific Screening',
    detail:
      'Recruiters specialized in finance, healthcare, and corporate operations evaluate credentials, certifications, and industry track records.',
  },
  {
    number: '02',
    title: 'Leadership & Cultural Alignment',
    detail:
      'Behavioral and stakeholder-communication assessments ensure candidates thrive in cross-functional enterprise environments.',
  },
  {
    number: '03',
    title: 'Confidential Executive Outreach',
    detail:
      'For sensitive leadership mandates, we conduct discreet market mapping and direct headhunting without public job-board exposure.',
  },
]

export default function NonItStaffingPage() {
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
                  Non-IT &amp; Corporate Staffing
                </span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                Corporate &amp; Executive Leaders Who{' '}
                <span className="text-[#D4AF37]">Scale Operations</span>
              </h1>
              <p className="text-[17px] lg:text-[18px] leading-[1.7] text-slate-200">
                Beyond technology, great enterprises run on disciplined finance, resilient
                supply chains, compliant healthcare teams, and visionary leadership across the
                United States and India.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  href="/contact?tab=hire&domain=Non-IT+%26+Corporate"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shadow-lg"
                >
                  Request Corporate Talent
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?tab=hire&domain=Executive+Search"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-heading font-semibold text-[15px] transition-colors"
                >
                  Executive Search Inquiry
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal className="lg:col-span-5" delay={0.2} duration={1.0}>
              <FloatSlow amplitude={10} duration={6.6}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/45 shadow-2xl bg-[#0F2342]">
                  <Image
                    src="/images/corporate-executive.jpg"
                    alt="Corporate finance and operations leaders reviewing strategy in a sunlit boardroom"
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

      {/* Corporate Verticals Grid */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              Functional Practice Areas
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              Dedicated Verticals for Every Business Function
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto mt-4" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {corporateVerticals.map((vertical, index) => {
              const Icon = vertical.icon
              return (
                <FloatCard
                  key={vertical.title}
                  delay={index * 0.08}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/40 shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-[22px] font-bold text-[#091526] leading-snug">
                        {vertical.title}
                      </h3>
                    </div>

                    <p className="text-[16px] leading-[1.7] text-slate-600 mb-5">
                      {vertical.description}
                    </p>

                    <div className="border-t border-slate-100 pt-4 mb-5">
                      <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0F2342] mb-3">
                        Representative Mandates
                      </div>
                      <ul className="space-y-2">
                        {vertical.roles.map((role) => (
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
                    href={`/contact?tab=hire&domain=${encodeURIComponent(vertical.title)}`}
                    className="inline-flex items-center gap-2 font-heading font-bold text-[15px] text-[#091526] hover:text-[#B89225] transition-colors pt-4 border-t border-slate-100"
                  >
                    Hire in {vertical.title}
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  </Link>
                </FloatCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Search Methodology */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              Executive Rigor
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              How We Deliver High-Impact Corporate Hires
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto mt-4" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {corporatePillars.map((pillar, index) => (
              <FloatCard
                key={pillar.number}
                delay={index * 0.1}
                className="p-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-colors duration-300"
              >
                <span className="font-heading text-sm font-bold text-[#B89225] tracking-widest">
                  {pillar.number}
                </span>
                <h3 className="font-heading text-[21px] font-bold text-[#091526] mt-2.5 mb-2.5 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[16px] leading-[1.7] text-slate-600 mb-0">
                  {pillar.detail}
                </p>
              </FloatCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-[#091526] text-white">
        <FadeUpSlow className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              Strategic Corporate Search
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white">
              Partner With Elvarqon for Your Next Corporate Mandate
            </h2>
            <p className="text-[17px] leading-[1.7] text-slate-300 mb-0">
              Whether building a global finance shared-services team or appointing a US VP of
              Operations, we deliver calibrated shortlists fast.
            </p>
          </div>

          <Link
            href="/contact?tab=hire&domain=Non-IT+%26+Corporate"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shrink-0 shadow-lg"
          >
            Start a Corporate Search
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </FadeUpSlow>
      </section>
    </div>
  )
}
