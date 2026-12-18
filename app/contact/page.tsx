import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ContactPortal } from '@/components/contact-portal'
import { FadeUpSlow, HeroReveal } from '@/components/motion-primitives'

export const metadata: Metadata = {
  title: 'Contact & Talent Requisition',
  description:
    'Submit an enterprise hiring requisition for US or India talent, or register your resume with Elvarqon Technologies.',
}

export default function ContactPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Header Banner */}
      <section className="bg-navy-grid text-white py-20 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <HeroReveal className="max-w-3xl space-y-5" duration={1.0}>
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                Talent Requisition &amp; Careers
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.02em] leading-[1.06] text-white">
              Start Your Search With{' '}
              <span className="text-[#D4AF37] italic font-medium">Precision</span>
            </h1>
            <p className="text-[18px] leading-[1.75] text-slate-200 mb-0">
              Whether you are an enterprise hiring leader launching a new mandate or a
              specialist professional exploring US and India opportunities, connect with our
              team below.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Portal Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <FadeUpSlow className="max-w-7xl mx-auto px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center text-slate-600">
                Loading enterprise requisition portal...
              </div>
            }
          >
            <ContactPortal />
          </Suspense>
        </FadeUpSlow>
      </section>
    </div>
  )
}
