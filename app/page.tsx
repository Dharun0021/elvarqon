import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  FadeUpSlow,
  FloatCard,
  FloatSlow,
  HeroReveal,
  SlideInLeft,
  SlideInRight,
} from '@/components/motion-primitives'

const metrics = [
  { value: '8+ Years', label: 'Industry Excellence' },
  { value: '2 Countries', label: 'India & USA Delivery' },
  { value: '48 Hours', label: 'First Candidate Shortlist' },
  { value: '96%', label: 'Client Retention' },
]

const serviceVerticals = [
  {
    number: '01',
    title: 'IT & Tech Staffing',
    image: '/images/it-engineering.jpg',
    imageAlt: 'Senior software engineers and cloud architects collaborating in a modern office',
    description:
      'Specialized engineering talent across Cloud & DevOps, Full-Stack Development, AI & Data Science, ERP/SAP, and Cybersecurity.',
    highlights: ['Cloud & DevOps', 'AI & Data Science', 'Full-Stack & ERP/SAP', 'Cybersecurity'],
    href: '/services/it-staffing',
    cta: 'Explore IT Staffing',
    icon: Cpu,
  },
  {
    number: '02',
    title: 'Non-IT & Corporate Staffing',
    image: '/images/corporate-executive.jpg',
    imageAlt: 'Corporate finance and operations executives reviewing strategy in a boardroom',
    description:
      'Strategic corporate professionals across Finance & Accounting, Healthcare & Life Sciences, Supply Chain, HR, and Executive Search.',
    highlights: ['Finance & Accounting', 'Healthcare & Life Sciences', 'Supply Chain & Ops', 'Executive Search'],
    href: '/services/non-it-staffing',
    cta: 'Explore Corporate Staffing',
    icon: Briefcase,
  },
  {
    number: '03',
    title: 'US Staffing & Workforce',
    image: '/images/us-operations.jpg',
    imageAlt: 'US executive office overlooking a metropolitan skyline at golden hour',
    description:
      'Compliant US workforce delivery built for American enterprises—supporting W2, Corp-to-Corp (C2C), 1099, Contract-to-Hire, and Bench Sales.',
    highlights: ['W2 & Corp-to-Corp (C2C)', '1099 & Contract-to-Hire', 'Bench Sales & Relocation', 'US Tax & Legal Compliance'],
    href: '/services/us-staffing',
    cta: 'Explore US Staffing',
    icon: ShieldCheck,
  },
]

const industries = [
  {
    name: 'Technology & Enterprise SaaS',
    detail: 'Product engineering, cloud infrastructure, and AI transformation teams.',
  },
  {
    name: 'Banking, FinTech & Financial Services',
    detail: 'Quantitative analysts, risk & compliance specialists, and core banking engineers.',
  },
  {
    name: 'Healthcare & Life Sciences',
    detail: 'Clinical operations, regulatory affairs, health-tech, and biopharma talent.',
  },
  {
    name: 'Manufacturing & Supply Chain',
    detail: 'ERP/SAP specialists, procurement leaders, and logistics operations.',
  },
  {
    name: 'Retail & Global E-Commerce',
    detail: 'Omnichannel engineering, merchandising analytics, and growth leadership.',
  },
  {
    name: 'Management & IT Consulting',
    detail: 'Advisory directors, project delivery leads, and rapid surge staffing.',
  },
]

const engagementModels = [
  {
    title: 'Contract Staffing',
    tag: 'Agile Project Delivery',
    bestFor: 'Time-sensitive initiatives, cloud migrations, and seasonal workload surges.',
    features: [
      '48-hour initial shortlist turnaround',
      'Flexible W2, C2C, and 1099 billing',
      'Full onboarding & payroll compliance',
    ],
  },
  {
    title: 'Contract-to-Hire',
    tag: 'De-Risked Conversion',
    bestFor: 'Evaluating technical fit and team chemistry before permanent commitment.',
    features: [
      'Seamless 3–6 month evaluation window',
      'Pre-negotiated conversion terms',
      'Higher long-term retention rates',
    ],
  },
  {
    title: 'Direct Placement',
    tag: 'Permanent & Executive',
    bestFor: 'Mission-critical full-time hires, leadership roles, and domain experts.',
    features: [
      'Deep market mapping & passive outreach',
      '4-stage technical & cultural vetting',
      'Replacement guarantee for peace of mind',
    ],
  },
  {
    title: 'RPO',
    tag: 'Embedded Scale',
    bestFor: 'High-growth enterprises scaling entire engineering or corporate teams.',
    features: [
      'Dedicated India + US recruiting pods',
      'Predictable cost-per-hire optimization',
      'Unified ATS & hiring analytics reporting',
    ],
  },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* 1. FULL-SCREEN HERO SECTION WITH OVERLAID TEXT */}
      <section className="relative min-h-[calc(100vh-116px)] flex flex-col justify-between bg-[#091526] text-white overflow-hidden border-b border-[#D4AF37]/25">
        {/* Full-bleed Background Image */}
        <Image
          src="/images/hero-bg.jpg"
          alt="Global technology and corporate leaders collaborating in an executive office"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-center"
        />

        {/* Deep Royal Navy Gradient Overlay for crisp text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#091526]/95 via-[#091526]/75 to-[#091526]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#091526]/90 via-transparent to-[#091526]/30"
          aria-hidden="true"
        />

        {/* Hero Copy Overlaid */}
        <div className="relative z-10 flex-1 flex items-center max-w-7xl w-full mx-auto px-6 lg:px-8 pt-20 pb-16 lg:pt-24 lg:pb-20">
          <HeroReveal className="max-w-2xl space-y-7" duration={1.0}>
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                Global Talent Acquisition &amp; Staffing
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.02em] leading-[1.06] text-white">
              Creating Impact:{' '}
              <span className="text-[#D4AF37]">Precision Talent</span> for Global
              Enterprises
            </h1>

            <p className="text-[18px] leading-[1.75] text-slate-200 max-w-xl">
              Elvarqon Technologies delivers vetted IT, Non-IT, and executive talent across
              the United States and India. Powered by 8+ years of strategic staffing
              excellence, we connect ambitious enterprises with leaders who execute from day
              one.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact?tab=hire"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-bold text-[15px] tracking-wide transition-all shadow-xl shadow-[#D4AF37]/20"
              >
                Hire Talent
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg border border-white/35 bg-[#091526]/40 backdrop-blur-sm hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-semibold text-[15px] transition-all"
              >
                Explore Services
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </HeroReveal>
        </div>

        {/* 4-Column Metrics Bar Anchored at Bottom */}
        <div className="relative z-10 bg-[#091526]/80 backdrop-blur-md border-t border-white/15">
          <HeroReveal delay={0.25} duration={0.95} className="max-w-7xl mx-auto px-6 lg:px-8 py-7">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
              {metrics.map((metric, idx) => (
                <div key={metric.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
                  <div className="font-heading text-3xl sm:text-4xl font-semibold text-[#D4AF37] tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-[15px] text-slate-200 mt-1 font-medium">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. SERVICE VERTICALS — INDIVIDUAL ALTERNATING SPLIT ROWS */}
      <section id="services" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B89225]">
              Our Expertise
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.12] text-[#091526] mt-2">
              Specialized Talent Across Every Critical Function
            </h2>
            <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto my-4" aria-hidden="true" />
            <p className="text-[17px] leading-[1.7] text-slate-600 mb-0">
              Dedicated domain practices built to match the speed, compliance, and technical
              rigor of global enterprises.
            </p>
          </FadeUpSlow>

          <div className="space-y-20">
            {serviceVerticals.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 1
              const ImageWrapper = isEven ? SlideInRight : SlideInLeft
              const ContentWrapper = isEven ? SlideInLeft : SlideInRight

              return (
                <div
                  key={service.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  {/* Image Side */}
                  <ImageWrapper
                    className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <FloatSlow amplitude={9} duration={6.8}>
                      <div className="relative">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#091526] shadow-2xl">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 48vw"
                            className="object-cover object-center transition-transform duration-1000 hover:scale-105"
                          />
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-[#091526]/65 via-transparent to-transparent"
                            aria-hidden="true"
                          />
                          <div className="absolute top-4 left-4 flex items-center gap-2.5 bg-[#091526]/90 text-[#D4AF37] px-3.5 py-2 rounded-lg border border-[#D4AF37]/40">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                            <span className="text-xs font-bold uppercase tracking-widest text-white">
                              {service.number} &middot; Practice
                            </span>
                          </div>
                        </div>
                      </div>
                    </FloatSlow>
                  </ImageWrapper>

                  {/* Content Side */}
                  <ContentWrapper
                    delay={0.1}
                    className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="inline-flex items-center gap-3">
                      <span className="w-7 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
                        {service.number} / Enterprise Vertical
                      </span>
                    </div>

                    <h3 className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#091526] leading-[1.14]">
                      {service.title}
                    </h3>

                    <p className="text-[17px] leading-[1.75] text-slate-600">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {service.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 text-[15px] font-medium text-[#091526]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#D4AF37] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#091526] hover:bg-[#0F2342] text-white font-semibold text-[15px] transition-colors shadow-md"
                      >
                        <span>{service.cta}</span>
                        <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                      </Link>
                    </div>
                  </ContentWrapper>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. ALTERNATING SPLIT SECTION A: TEXT LEFT / FLOATING IMAGE RIGHT (US & GLOBAL DELIVERY) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <SlideInLeft className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
                  Global Delivery Model
                </span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526]">
                24/7 Recruitment Engine: India Hub Meets US Alignment
              </h2>

              <p className="text-[17px] leading-[1.7] text-slate-600">
                Our cross-border operating model turns timezone differences into a competitive
                hiring advantage. While your US leadership wraps up the day, our India Delivery
                Hub sources, screens, and shortlists—delivering interview-ready candidates by
                morning.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <Clock className="w-5 h-5 text-[#D4AF37] mb-2" aria-hidden="true" />
                  <h3 className="font-heading text-[18px] font-bold text-[#091526] mb-1">
                    Seamless Overlap
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-slate-600 mb-0">
                    EST/PST client account leads paired with 24/7 IST sourcing pods.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37] mb-2" aria-hidden="true" />
                  <h3 className="font-heading text-[18px] font-bold text-[#091526] mb-1">
                    Full Compliance
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-slate-600 mb-0">
                    US W2, C2C, 1099, E-Verify, and Indian statutory payroll readiness.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/services/us-staffing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#091526] hover:bg-[#0F2342] text-white font-heading font-bold text-[15px] transition-colors"
                >
                  Explore US &amp; Global Delivery
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                </Link>
              </div>
            </SlideInLeft>

            {/* Floating Image Right */}
            <SlideInRight className="lg:col-span-6" delay={0.15}>
              <FloatSlow amplitude={10} duration={6.6}>
                <div className="relative">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-2xl">
                    <Image
                      src="/images/us-operations.jpg"
                      alt="US and India global talent delivery network hub"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#091526] text-white p-5 rounded-xl border border-[#D4AF37]/40 shadow-2xl max-w-xs">
                    <div className="font-heading font-bold text-[#D4AF37] text-base">
                      Follow-The-Sun Delivery
                    </div>
                    <p className="text-sm text-slate-300 mt-1 mb-0 leading-snug">
                      US intake by day, India 4-stage technical vetting overnight, 48-hour
                      shortlist delivery.
                    </p>
                  </div>
                </div>
              </FloatSlow>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* 4. ALTERNATING SPLIT SECTION B: IMAGE LEFT / CONTENT RIGHT (CORPORATE & EXECUTIVE) */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Floating Image Left */}
            <SlideInLeft className="lg:col-span-6 order-2 lg:order-1">
              <FloatSlow amplitude={10} duration={7.2}>
                <div className="relative">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-2xl">
                    <Image
                      src="/images/corporate-executive.jpg"
                      alt="Corporate executives aligning on strategic workforce planning"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="hidden sm:block absolute -bottom-6 -right-6 bg-white text-[#091526] p-5 rounded-xl border border-[#D4AF37]/50 shadow-2xl max-w-xs">
                    <div className="font-heading font-bold text-[#091526] text-base">
                      4-Stage Technical &amp; Executive Vetting
                    </div>
                    <p className="text-sm text-slate-600 mt-1 mb-0 leading-snug">
                      Every candidate is calibrated for domain mastery, communication, and
                      cultural fit.
                    </p>
                  </div>
                </div>
              </FloatSlow>
            </SlideInLeft>

            {/* Content Right */}
            <SlideInRight className="lg:col-span-6 space-y-5 order-1 lg:order-2" delay={0.15}>
              <div className="inline-flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
                  Vetted Precision
                </span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526]">
                Domain-Led Screening Across IT &amp; Corporate Mandates
              </h2>

              <p className="text-[17px] leading-[1.7] text-slate-600">
                We replace high-volume resume forwarding with targeted executive calibration.
                Whether hiring Principal Cloud Architects or Finance Controllers, your team
                only interviews pre-vetted finalists.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  'Role calibration & technical architecture mapping before sourcing',
                  'Hands-on coding, system design, or corporate case assessments',
                  'Work authorization, reference & compliance verification built in',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[16px] font-medium text-[#091526]"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/services/it-staffing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors"
                >
                  IT Staffing Practice
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/non-it-staffing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 hover:border-[#091526] text-[#091526] font-heading font-semibold text-[15px] transition-colors"
                >
                  Non-IT &amp; Executive
                </Link>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES & ENGAGEMENT MODELS (COMPACT TWO-BAND FLOW) */}
      <section id="industries" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              Industries We Serve
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              Domain Intelligence Across High-Growth Sectors
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto mt-4" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <FloatCard
                key={industry.name}
                delay={index * 0.06}
                className="p-6 rounded-2xl border border-slate-200 bg-[#F8FAFC]/60 hover:bg-white hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#091526] text-[#D4AF37] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-[19px] font-bold text-[#091526] leading-snug">
                    {industry.name}
                  </h3>
                </div>
                <p className="text-[16px] leading-[1.65] text-slate-600 mb-0">
                  {industry.detail}
                </p>
              </FloatCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STAFFING ENGAGEMENT MODELS */}
      <section id="engagement-models" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUpSlow className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
              Flexible Engagement Models
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526] mt-2">
              Commercial Structures Built Around Your Goals
            </h2>
            <div className="w-14 h-[2px] bg-[#D4AF37] mx-auto mt-4" aria-hidden="true" />
          </FadeUpSlow>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementModels.map((model, index) => (
              <FloatCard
                key={model.title}
                delay={index * 0.08}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4AF37] p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-colors duration-300"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#B89225] mb-2">
                    {model.tag}
                  </span>
                  <h3 className="font-heading text-[21px] font-bold text-[#091526] mb-2.5 leading-snug">
                    {model.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-slate-600 mb-5">
                    {model.bestFor}
                  </p>
                  <ul className="space-y-2 border-t border-slate-100 pt-4 mb-5">
                    {model.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-[14px] text-[#0F2342] font-medium"
                      >
                        <Layers className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?tab=hire&model=${encodeURIComponent(model.title)}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-heading font-bold text-[#091526] hover:text-[#B89225] transition-colors"
                >
                  Request {model.title}
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                </Link>
              </FloatCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LEADERSHIP SPOTLIGHT */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeUpSlow className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B89225]">
                  Leadership Spotlight
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#091526]">
                Executive Guidance Rooted in Real Delivery
              </h2>
              <p className="text-[17px] leading-[1.7] text-slate-600">
                Elvarqon Technologies is led by practitioners who have built high-performing
                technology and corporate teams across North America and India.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-heading font-bold text-[15px] text-[#091526] border-b-2 border-[#D4AF37] pb-1 hover:text-[#B89225] transition-colors"
              >
                Read Full Leadership Profile
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </FadeUpSlow>

            <FadeUpSlow className="lg:col-span-7" delay={0.14}>
              <article className="bg-[#F8FAFC] rounded-2xl border border-slate-200 hover:border-[#D4AF37]/80 p-7 sm:p-9 flex flex-col sm:flex-row gap-7 items-start shadow-sm hover:shadow-2xl transition-all duration-300">
                <FloatSlow amplitude={8} duration={6.2} className="shrink-0">
                  <div className="relative w-36 h-44 sm:w-40 sm:h-48 overflow-hidden rounded-xl border-2 border-[#D4AF37] bg-[#091526] shadow-xl">
                    <Image
                      src="/images/ceo-portrait.jpg"
                      alt="Levin Prashanth, Founder and CEO of Elvarqon Technologies"
                      fill
                      sizes="(max-width: 640px) 144px, 160px"
                      className="object-cover object-top"
                    />
                  </div>
                </FloatSlow>

                <div className="space-y-3.5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89225]">
                      Founder &amp; Chief Executive Officer
                    </span>
                    <h3 className="font-heading text-2xl sm:text-[28px] font-bold text-[#091526] mt-1 leading-tight">
                      Levin Prashanth
                    </h3>
                  </div>

                  <p className="text-[16px] leading-[1.7] text-slate-600">
                    With 8+ years of hands-on leadership in IT Recruitment, Strategic Staffing,
                    and International Business Development, Levin architected Elvarqon&apos;s
                    cross-border delivery engine for US and global enterprises.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['IT Recruitment', 'Strategic Staffing', 'US & Global BD', 'Executive Search'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-[#0F2342]"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>

                  <div className="pt-1">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 text-[15px] font-heading font-bold text-[#091526] hover:text-[#B89225] transition-colors"
                    >
                      About Elvarqon &amp; CEO
                      <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeUpSlow>
          </div>
        </div>
      </section>

      {/* 8. ENTERPRISE CONVERSION BANNER */}
      <section className="py-16 lg:py-20 bg-[#0F2342] text-white">
        <FadeUpSlow className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Ready to Scale Your Team?
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white">
              Receive Your First Vetted Shortlist Within 48 Hours.
            </h2>
            <p className="text-[17px] leading-[1.7] text-slate-300 mb-0">
              Submit a talent requisition for US or India roles, or connect with our staffing
              directors to structure an RPO or contract engagement.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/contact?tab=hire"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors shadow-lg"
            >
              <Users className="w-4 h-4" aria-hidden="true" />
              Hire Talent Now
            </Link>
            <Link
              href="/contact?tab=candidate"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-heading font-semibold text-[15px] transition-colors"
            >
              Submit Resume
            </Link>
          </div>
        </FadeUpSlow>
      </section>
    </div>
  )
}
