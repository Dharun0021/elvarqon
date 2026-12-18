"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Users,
  CheckCircle2,
  Layers,
} from "lucide-react";
import {
  MEDIA,
  EASE_LUXE,
  INDUSTRIES,
  ENGAGEMENT_MODELS,
} from "@/components/elvarqon-data";
import {
  AmbientOrbs,
  AnimatedCounter,
  GoldShimmerButton,
} from "@/components/elvarqon-ui";

export default function HomePage() {
  const router = useRouter();
  const [activeModel, setActiveModel] = useState("contract");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <div>
      {/* 1. CINEMATIC HERO (#091526) */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#091526] bg-arch-grid text-white pt-28 pb-14 lg:pt-32 lg:pb-16"
      >
        <AmbientOrbs />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-[#D4AF37]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  Global Talent Acquisition · US &amp; India
                </span>
              </div>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.06] tracking-[-0.015em] text-white">
                Precision talent for{" "}
                <em className="italic text-[#E9CC74]">enterprise</em>{" "}
                organizations.
              </h1>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
                Vetted IT, corporate, and 50-state US workforce solutions —
                delivered by one dual-shore partner.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <GoldShimmerButton
                  onClick={() => router.push("/contact?practice=IT+Staffing")}
                >
                  <span>Submit Requisition</span>
                  <ArrowRight className="h-4 w-4" />
                </GoldShimmerButton>
                <button
                  onClick={() => {
                    document
                      .getElementById("practice-areas")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/[0.04] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <span>Explore Practices</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                style={{ y: heroImageY }}
                className="relative overflow-hidden border border-white/15 bg-white/[0.04] backdrop-blur-xl p-2 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
              >
                <img
                  src={MEDIA.heroArch}
                  alt="Enterprise architecture headquarters"
                  className="aspect-[16/10] w-full object-cover opacity-90"
                />
                <div className="flex items-center justify-between px-3 py-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-slate-300">
                  <span>Dual-Shore Delivery</span>
                  <span className="text-[#E9CC74]">US · India</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-white/[0.04] backdrop-blur-xl">
            {[
              { value: 48, suffix: "h", label: "Avg. Qualified Shortlist" },
              { value: 96, suffix: "%", label: "12-Month Retention" },
              { value: 50, suffix: "", label: "US States Covered" },
              { value: 24, suffix: "/7", label: "Dual-Shore Sourcing" },
            ].map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`px-6 py-5 ${
                  idx !== 0 ? "lg:border-l lg:border-white/10" : ""
                } ${idx % 2 === 1 ? "border-l border-white/10" : ""} ${
                  idx >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <div className="font-serif-editorial text-3xl sm:text-4xl text-[#E9CC74]">
                  <AnimatedCounter target={kpi.value} suffix={kpi.suffix} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SPECIALIZED TALENT ACROSS EVERY CRITICAL FUNCTION */}
      <section
        id="practice-areas"
        className="bg-white py-20 lg:py-24 border-t border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center mb-16 lg:mb-20">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89225] mb-3">
              OUR EXPERTISE
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-[-0.015em] text-[#091526] leading-[1.12]">
              Specialized Talent Across Every Critical Function
            </h2>
            <div className="mx-auto my-5 h-[2px] w-12 bg-[#D4AF37]" />
            <p className="text-[15px] leading-relaxed text-[#475569]">
              Three dedicated practices built for speed, compliance, and rigor.
            </p>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {[
              {
                id: "it-staffing",
                badge: "01 · PRACTICE",
                eyebrow: "01 / ENTERPRISE VERTICAL",
                title: "IT & Tech Staffing",
                desc: "Vetted engineering talent for cloud, AI, cybersecurity, and enterprise platforms.",
                image: MEDIA.itStaffing,
                ctaLabel: "Explore IT Staffing",
                route: "/services/it-staffing",
                reverse: false,
                capabilities: [
                  "Cloud & DevOps",
                  "AI & Data Science",
                  "Full-Stack & ERP/SAP",
                  "Cybersecurity",
                ],
              },
              {
                id: "non-it-staffing",
                badge: "02 · PRACTICE",
                eyebrow: "02 / ENTERPRISE VERTICAL",
                title: "Non-IT & Corporate Staffing",
                desc: "Leadership and core business talent across finance, HR, ops, and healthcare.",
                image: MEDIA.nonItStaffing,
                ctaLabel: "Explore Corporate Staffing",
                route: "/services/non-it-staffing",
                reverse: true,
                capabilities: [
                  "Finance & Accounting",
                  "Healthcare & Life Sciences",
                  "Supply Chain & Ops",
                  "Executive Search",
                ],
              },
              {
                id: "us-staffing",
                badge: "03 · PRACTICE",
                eyebrow: "03 / ENTERPRISE VERTICAL",
                title: "US Staffing & Workforce",
                desc: "50-state compliant contingent and direct delivery across W2, C2C, and EOR.",
                image: MEDIA.usStaffing,
                ctaLabel: "Explore US Staffing",
                route: "/services/us-staffing",
                reverse: false,
                capabilities: [
                  "W2 & Corp-to-Corp (C2C)",
                  "1099 & Contract-to-Hire",
                  "Bench Sales & Relocation",
                  "US Tax & Legal Compliance",
                ],
              },
            ].map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: EASE_LUXE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    item.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-[0_20px_50px_rgba(9,21,38,0.1)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#091526]/85 px-3.5 py-1.5 backdrop-blur-md">
                      <Layers className="h-3 w-3 text-[#D4AF37]" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    item.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="h-[1px] w-7 bg-[#D4AF37]" />
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#B89225]">
                      {item.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#091526]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
                    {item.desc}
                  </p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[13px] font-medium text-[#091526]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <button
                      onClick={() => router.push(item.route)}
                      className="inline-flex items-center gap-2.5 rounded-md bg-[#091526] px-6 py-3.5 text-[12px] font-semibold tracking-[0.04em] text-white transition-all duration-300 hover:bg-[#0F2342] hover:shadow-[0_10px_25px_rgba(9,21,38,0.2)] cursor-pointer"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GLOBAL DELIVERY ENGINE */}
      <section className="bg-white py-20 lg:py-24 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-7 bg-[#D4AF37]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F2342]">
                  Global Delivery Engine
                </span>
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.1] tracking-[-0.015em] text-[#091526]">
                US onshore leadership.
                <br />
                India technical scale.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[15.5px] leading-relaxed text-[#475569] max-w-lg">
                US partners lead calibration and compliance. India hubs drive
                continuous 24/7 sourcing velocity.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#091526] bg-arch-grid border border-[#0F2342] p-6 sm:p-10 lg:p-14 shadow-[0_20px_50px_rgba(9,21,38,0.12)]">
            <AmbientOrbs subtle />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-11 gap-6 lg:gap-4 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: EASE_LUXE }}
                className="lg:col-span-4 border border-white/15 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                    North America Hub
                  </span>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                  </span>
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-white">
                  United States
                </h3>
                <div className="mt-1.5 text-[12.5px] font-medium text-[#94A3B8]">
                  New York · Dallas · Austin
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-slate-300">
                  VMS/MSP governance and 50-state W2/EOR compliance.
                </p>
              </motion.div>

              <div className="lg:col-span-3 flex flex-col items-center justify-center py-4 lg:py-0 px-2">
                <div className="relative w-full h-[1px] bg-white/15 overflow-hidden">
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#E9CC74] to-transparent"
                  />
                </div>
                <span className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] text-center">
                  24/7 Follow-the-Sun
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: EASE_LUXE }}
                className="lg:col-span-4 border border-white/15 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                    Engineering &amp; Sourcing
                  </span>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]" />
                  </span>
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-white">
                  India
                </h3>
                <div className="mt-1.5 text-[12.5px] font-medium text-[#94A3B8]">
                  Bengaluru · Hyderabad · Chennai
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-slate-300">
                  Technical sourcing, domain vetting, and delivery pods.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5. RECRUITMENT DELIVERY FLOW */}
      <section className="bg-[#F8FAFC] border-t border-slate-200/80 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89225] mb-3">
              HIRING PROCESS
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-[-0.015em] text-[#091526] leading-[1.12]">
              From Requirement to Onboarding
            </h2>
            <div className="mx-auto my-5 h-[2px] w-12 bg-[#D4AF37]" />
            <p className="text-[15px] leading-relaxed text-[#475569]">
              A four-stage pipeline built for speed and precision.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="pointer-events-none hidden lg:block absolute top-14 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/70 to-[#D4AF37]/20" />

            {[
              {
                step: "01",
                title: "Resume Shortlist",
                sla: "Within 12–24 hrs",
                desc: "High-signal profiles matched to your stack and role brief.",
                icon: Layers,
              },
              {
                step: "02",
                title: "Cold Call & Screening",
                sla: "24–36 hrs",
                desc: "Direct checks on communication, authorization, and rate fit.",
                icon: Users,
              },
              {
                step: "03",
                title: "Technical Interview",
                sla: "48 hrs",
                desc: "Domain vetting before candidates reach your hiring panel.",
                icon: Cpu,
              },
              {
                step: "04",
                title: "Selected & Onboarded",
                sla: "Offer to Day 1",
                desc: "Offer close, I-9 / E-Verify compliance, and Day-1 start.",
                icon: CheckCircle2,
              },
            ].map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: EASE_LUXE,
                  }}
                  className="group relative flex flex-col justify-between border border-slate-200 bg-white p-7 shadow-[0_8px_28px_rgba(9,21,38,0.04)] hover:border-[#D4AF37]/60 hover:shadow-[0_14px_34px_rgba(9,21,38,0.08)] transition-all"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-300 group-hover:scale-x-100" />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#091526] text-[#D4AF37]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#B89225]">
                        STEP {stage.step}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-2xl font-normal text-[#091526]">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                      {stage.sla}
                    </span>
                    {idx < 3 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ENGAGEMENT MODELS */}
      <section className="bg-white py-20 lg:py-24 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-7 bg-[#D4AF37]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F2342]">
                  Engagement Models
                </span>
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-[-0.015em] text-[#091526]">
                Flexible commercial structures.
              </h2>
            </div>

            <div className="inline-flex flex-nowrap overflow-x-auto max-w-full border border-slate-200 bg-white p-1 self-start lg:self-auto shrink-0">
              {ENGAGEMENT_MODELS.map((m) => {
                const active = activeModel === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveModel(m.id)}
                    className={`relative whitespace-nowrap px-4 sm:px-5 py-2.5 text-[12px] font-semibold tracking-[0.02em] transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[#091526] hover:text-[#B89225]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="engagement-tab-bg"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 bg-[#091526]"
                      />
                    )}
                    <span className="relative z-10">{m.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {ENGAGEMENT_MODELS.filter((m) => m.id === activeModel).map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_LUXE }}
                className="border border-slate-200 bg-white p-8 sm:p-10 lg:p-12 shadow-[0_14px_40px_rgba(9,21,38,0.06)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-8">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B89225]">
                      {m.index} — {m.subtitle}
                    </div>
                    <h3 className="mt-3 font-serif-editorial text-3xl sm:text-4xl font-normal text-[#091526]">
                      {m.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#475569]">
                      {m.desc}
                    </p>
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
                      {m.bullets.map((b) => (
                        <div
                          key={b}
                          className="border-l-2 border-[#D4AF37] pl-4 text-[13px] font-medium leading-snug text-[#091526]"
                        >
                          {b}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-10 flex flex-col justify-between gap-8">
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                        Benchmark SLA
                      </div>
                      <div className="mt-1 font-serif-editorial text-5xl text-[#091526] tabular-nums">
                        {m.metric}
                      </div>
                      <div className="mt-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B89225]">
                        {m.metricLabel}
                      </div>
                    </div>

                    <GoldShimmerButton
                      onClick={() => router.push("/contact?practice=IT+Staffing")}
                      className="w-full"
                    >
                      <span>Discuss This Model</span>
                      <ArrowRight className="h-4 w-4" />
                    </GoldShimmerButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 5. SECTOR FLUENCY */}
      <section className="bg-[#F8FAFC] border-t border-slate-200/80 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-[-0.015em] text-[#091526]">
              Sector Fluency Across Regulated &amp; Growth Markets
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((ind) => (
              <motion.div
                key={ind.index}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASE_LUXE }}
                className="group relative overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(9,21,38,0.04)] hover:border-[#D4AF37]/60 hover:shadow-[0_14px_34px_rgba(9,21,38,0.08)] transition-all min-h-[158px] flex"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-300 group-hover:scale-x-100 z-20" />

                <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%] overflow-hidden">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    className="h-full w-full object-cover grayscale contrast-110 opacity-75 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col justify-between p-6 w-[74%]">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B89225] tabular-nums">
                      {ind.index}
                    </span>
                    <h3 className="mt-1.5 font-serif-editorial text-[21px] font-normal leading-snug text-[#091526]">
                      {ind.name}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-medium text-[#475569]">
                      {ind.metric}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#B89225] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXECUTIVE GLASS CTA BAND */}
      <section className="relative overflow-hidden bg-[#091526] text-white py-24 lg:py-28">
        <AmbientOrbs />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="border border-white/15 bg-white/[0.04] backdrop-blur-xl px-8 py-14 sm:px-14 sm:py-16">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
              Executive Partnership
            </span>
            <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight text-white">
              Ready to build a higher-caliber team?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              Share your mandate and receive a calibrated delivery plan within
              one business day.
            </p>
            <div className="mt-10 flex justify-center">
              <GoldShimmerButton
                onClick={() => router.push("/contact?practice=IT+Staffing")}
              >
                <span>Initiate a Search</span>
                <ArrowRight className="h-4 w-4" />
              </GoldShimmerButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
