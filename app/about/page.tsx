"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Award, Globe, ShieldCheck, Target } from "lucide-react";
import { MEDIA } from "@/components/elvarqon-data";
import {
  AmbientOrbs,
  AnimatedCounter,
  SpotlightCard,
} from "@/components/elvarqon-ui";

export default function AboutPage() {
  const router = useRouter();

  return (
    <div>
      <section className="relative overflow-hidden bg-[#091526] bg-arch-grid text-white pt-28 pb-14 lg:pt-32 lg:pb-16">
        <AmbientOrbs />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-[#D4AF37]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  About Elvarqon Technologies
                </span>
              </div>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.06] tracking-[-0.015em] text-white">
                Built for organizations that refuse to compromise on{" "}
                <em className="italic text-[#E9CC74]">talent.</em>
              </h1>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
                Founded with a clear conviction—that enterprise staffing deserves
                the discipline, transparency, and strategic foresight of a
                top-tier consulting firm—Elvarqon bridges US corporate ambition
                with global technical excellence.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/15 bg-white/[0.04] backdrop-blur-xl p-2 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <img
                  src={MEDIA.aboutOffice}
                  alt="Elvarqon executive workspace"
                  className="aspect-[16/10] w-full object-cover opacity-90"
                />
                <div className="flex items-center justify-between px-3 py-2.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-slate-300">
                  <span>Executive Practice</span>
                  <span className="text-[#E9CC74]">US · India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-white/[0.04] backdrop-blur-xl">
            {[
              { value: 10, suffix: "+", label: "Years Operating Discipline" },
              { value: 50, suffix: "", label: "US States Covered" },
              { value: 96, suffix: "%", label: "12-Month Retention" },
              { value: 24, suffix: "/7", label: "Dual-Shore Velocity" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-6 py-5 ${
                  idx !== 0 ? "lg:border-l lg:border-white/10" : ""
                } ${idx % 2 === 1 ? "border-l border-white/10" : ""} ${
                  idx >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <div className="font-serif-editorial text-3xl sm:text-4xl text-[#E9CC74]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B89225]">
                Operating Ethos
              </span>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-normal text-[#091526]">
                Four founding principles.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569]">
              Every search mandate across our US onshore and India technical
              hubs is governed by measurable quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                index: "01",
                icon: Target,
                title: "Precision over Volume",
                desc: "Every shortlist is curated to maximize signal. Three exceptional candidates outperform thirty unvetted resumes.",
              },
              {
                index: "02",
                icon: ShieldCheck,
                title: "Transparent Governance",
                desc: "Clear rate structures, honest market intelligence, and audit-ready US & India statutory compliance.",
              },
              {
                index: "03",
                icon: Globe,
                title: "Cross-Border Excellence",
                desc: "Unified accountability across US client directors and India technical engineering hubs.",
              },
              {
                index: "04",
                icon: Award,
                title: "Long-Term Partnership",
                desc: "We measure success by 12-month retention and team impact, not transactional placement counts.",
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <SpotlightCard
                  key={p.title}
                  dark={false}
                  className="border border-[#E2E8F0] bg-[#F8FAFC] p-7 hover:border-[#D4AF37]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF37]/40 bg-[#D4AF37]/10">
                      <Icon className="h-4 w-4 text-[#B89225]" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#B89225]">
                      {p.index}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-normal text-[#091526]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {p.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B89225]">
                Leadership
              </span>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-normal text-[#091526]">
                Executive governance.
              </h2>
            </div>
            <button
              onClick={() => router.push("/contact?practice=IT+Staffing")}
              className="inline-flex items-center gap-2 self-start md:self-auto border border-[#091526] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#091526] hover:bg-[#091526] hover:text-white transition-colors cursor-pointer"
            >
              <span>Connect With Leadership</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Managing Director",
                role: "North America & Executive Search",
                img: MEDIA.exec1,
              },
              {
                name: "VP, Enterprise Delivery",
                role: "Global Client Partnerships",
                img: MEDIA.exec2,
              },
              {
                name: "Head of Technical Talent",
                role: "India Delivery Hubs",
                img: MEDIA.exec3,
              },
            ].map((leader) => (
              <div
                key={leader.name}
                className="group border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_10px_30px_rgba(9,21,38,0.05)] hover:border-[#D4AF37]/60 transition-colors"
              >
                <div className="relative overflow-hidden bg-[#091526]">
                  <img
                    src={leader.img}
                    alt={leader.name}
                    className="h-[340px] w-full object-cover object-top grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#D4AF37] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                </div>
                <div className="p-6">
                  <div className="font-serif-editorial text-2xl text-[#091526]">
                    {leader.name}
                  </div>
                  <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#475569]">
                    {leader.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
