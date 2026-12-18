import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  MapPin,
  ShieldCheck,
  Target,
} from 'lucide-react'
import { FadeUpSlow, FloatCard, FloatSlow, HeroReveal } from '@/components/motion-primitives'

export const metadata: Metadata = {
  title: 'About Us & Leadership',
  description:
    'Learn about Elvarqon Technologies Private Limited, our India & US global footprint, core values, and Founder & CEO Levin Prashanth.',
}

const coreValues = [
  {
    number: '01',
    title: 'Precision Over Volume',
    description:
      'We never flood hiring managers with unvetted resumes. Every candidate presented has passed structured technical and cultural calibration.',
  },
  {
    number: '02',
    title: 'Cross-Border Transparency',
    description:
      'Clear rate cards, honest market feedback, and real-time communication across EST, PST, and IST timezones.',
  },
  {
    number: '03',
    title: 'Compliance Without Compromise',
    description:
      'From US W2, C2C, and E-Verify standards to Indian statutory governance, integrity underpins every placement.',
  },
  {
    number: '04',
    title: 'Long-Term Partnership',
    description:
      'Our 96% client retention reflects relationships built on accountability long after a candidate’s start date.',
  },
]

const ceoCredentials = [
  '8+ Years in IT Recruitment & Executive Search',
  'Strategic US & India Workforce Architecture',
  'Enterprise B2B Business Development',
  'High-Retention Delivery Pod Leadership',
]

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Banner */}
      <section className="bg-navy-grid text-white py-24 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <HeroReveal className="max-w-3xl space-y-6" duration={1.0}>
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                About Elvarqon Technologies
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-[-0.02em] leading-[1.06] text-white">
              Building High-Impact Teams Across{' '}
              <span className="text-[#D4AF37] italic font-medium">Continents</span>
            </h1>
            <p className="text-[18px] leading-[1.75] text-slate-200">
              Elvarqon Technologies Private Limited is a global talent acquisition and strategic
              staffing firm uniting deep technical vetting in India with compliant enterprise
              delivery in the United States.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Mission & Global Footprint */}
      <section className="py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <FadeUpSlow className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
                  Our Mission
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.12] text-[#091526]">
                Right Role. Right Impact. Measurable Enterprise Value.
              </h2>
              <p className="text-[17px] leading-[1.75] text-slate-600">
                Modern enterprises cannot afford slow hiring cycles or misaligned hires. Our
                mission is to serve as an embedded talent partner—combining domain-led
                recruiters, rigorous 4-stage screening, and follow-the-sun execution so your
                organization scales with certainty.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <Target className="w-6 h-6 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span className="font-[family-name:var(--font-ui)] font-semibold text-[#091526] text-[16px]">
                  48-hour initial shortlist commitment &middot; 96% enterprise client retention
                </span>
              </div>
            </FadeUpSlow>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FloatCard
                delay={0.1}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-7 shadow-sm hover:shadow-xl transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/40 mb-5">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.14em] text-[#B89225]">
                  North America
                </span>
                <h3 className="font-heading text-[24px] font-semibold text-[#091526] mt-1 mb-3">
                  US Client Operations
                </h3>
                <p className="text-[16px] leading-[1.7] text-slate-600 mb-0">
                  Client account alignment, W2 / C2C / 1099 workforce delivery, vendor compliance,
                  and executive search across major US business hubs.
                </p>
              </FloatCard>

              <FloatCard
                delay={0.2}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-7 shadow-sm hover:shadow-xl transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/40 mb-5">
                  <Globe2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.14em] text-[#B89225]">
                  APAC Center
                </span>
                <h3 className="font-heading text-[24px] font-semibold text-[#091526] mt-1 mb-3">
                  India Delivery Hub
                </h3>
                <p className="text-[16px] leading-[1.7] text-slate-600 mb-0">
                  24/7 sourcing engine, technical assessment panels, RPO delivery pods, and
                  domestic India enterprise hiring support.
                </p>
              </FloatCard>
            </div>
          </div>
        </div>
      </section>

      {/* Expanded Founder & CEO Profile */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.22em] text-[#B89225]">
              Executive Leadership
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight leading-[1.12] text-[#091526] mt-3">
              Founder &amp; Chief Executive Officer
            </h2>
            <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mt-5" aria-hidden="true" />
          </FadeUpSlow>

          <FadeUpSlow>
            <div className="bg-[#091526] text-white rounded-2xl border border-[#D4AF37]/35 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center shadow-2xl">
              <div className="lg:col-span-4">
                <FloatSlow amplitude={10} duration={6.5}>
                  <div className="relative aspect-[4/5] w-full max-w-sm mx-auto overflow-hidden rounded-2xl border-2 border-[#D4AF37] shadow-2xl bg-[#0F2342]">
                    <Image
                      src="/images/ceo-portrait.jpg"
                      alt="Levin Prashanth, Founder & CEO of Elvarqon Technologies Private Limited"
                      fill
                      sizes="(max-width: 1024px) 100vw, 32vw"
                      className="object-cover object-top"
                    />
                  </div>
                </FloatSlow>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    Founder &amp; CEO &middot; Elvarqon Technologies Private Limited
                  </div>
                  <h3 className="font-heading text-4xl sm:text-[44px] font-semibold text-white mt-2 leading-tight">
                    Levin Prashanth
                  </h3>
                </div>

                <p className="text-[17px] leading-[1.75] text-slate-300">
                  Levin Prashanth brings over eight years of specialized leadership across IT
                  Recruitment, Strategic Staffing, and International Business Development. Having
                  partnered with high-growth technology firms, tier-1 consulting organizations,
                  and Fortune-level enterprises across the United States and India, he founded
                  Elvarqon Technologies to replace transactional recruiting with precision,
                  accountability, and executive-grade delivery.
                </p>

                <p className="text-[17px] leading-[1.75] text-slate-300">
                  Under his direction, Elvarqon operates a unified India–US delivery model that
                  combines deep domain vetting with strict US workforce compliance—helping clients
                  reduce time-to-shortlist to 48 hours while maintaining a 96% client retention
                  rate.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {ceoCredentials.map((cred) => (
                    <div
                      key={cred}
                      className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#0F2342] border border-white/10 text-[15px] font-medium text-slate-100"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#D4AF37] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-[family-name:var(--font-ui)] font-bold text-sm transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    Connect on LinkedIn
                  </a>
                  <Link
                    href="/contact?tab=hire"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-[family-name:var(--font-ui)] font-semibold text-sm transition-colors"
                  >
                    Partner With Leadership
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeUpSlow>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.22em] text-[#B89225]">
              Our Principles
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight leading-[1.12] text-[#091526] mt-3">
              Core Values That Govern Every Search
            </h2>
            <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mt-5" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, index) => (
              <FloatCard
                key={val.number}
                delay={index * 0.1}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-7 shadow-sm hover:shadow-xl transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-[family-name:var(--font-ui)] text-sm font-bold text-[#B89225] tracking-widest">
                    {val.number}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#091526]/40" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-[24px] font-semibold text-[#091526] mb-3 leading-snug">
                  {val.title}
                </h3>
                <p className="text-[16px] leading-[1.7] text-slate-600 mb-0">
                  {val.description}
                </p>
              </FloatCard>
            ))}
          </div>

          <FadeUpSlow className="mt-16 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-4">
              <Compass className="w-8 h-8 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-[26px] font-semibold text-[#091526]">
                  Ready to build with Elvarqon?
                </h3>
                <p className="text-[16px] text-slate-600 mb-0">
                  Submit a hiring requisition or explore our US and IT staffing capabilities.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-[family-name:var(--font-ui)] font-bold text-sm transition-colors shrink-0"
            >
              Contact Our Team
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeUpSlow>
        </div>
      </section>
    </div>
  )
}
