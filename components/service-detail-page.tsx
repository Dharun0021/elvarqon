"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PracticeData } from "./elvarqon-data";
import {
  AmbientOrbs,
  FaqItem,
  GoldShimmerButton,
  SpotlightCard,
} from "./elvarqon-ui";

export function ServiceDetailPage({ data }: { data: PracticeData }) {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <section className="relative overflow-hidden bg-[#091526] bg-arch-grid text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <AmbientOrbs />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <button
            onClick={() => router.push("/")}
            className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <span>← Back to Overview</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-[#D4AF37]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  {data.index} / {data.code} — {data.eyebrow}
                </span>
              </div>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-white">
                {data.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
                {data.description}
              </p>
              <div className="mt-9">
                <GoldShimmerButton
                  onClick={() =>
                    router.push(
                      `/contact?practice=${encodeURIComponent(data.formValue)}`
                    )
                  }
                >
                  <span>Submit {data.formValue} Requisition</span>
                  <ArrowRight className="h-4 w-4" />
                </GoldShimmerButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/15 bg-white/[0.04] backdrop-blur-xl p-2">
                <img
                  src={data.image}
                  alt={data.shortTitle}
                  className="h-[300px] sm:h-[340px] w-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-white/[0.04] backdrop-blur-xl">
            {data.slas.map((s, idx) => (
              <div
                key={s.label}
                className={`px-6 py-5 ${
                  idx !== 0 ? "lg:border-l lg:border-white/10" : ""
                } ${idx % 2 === 1 ? "border-l border-white/10" : ""} ${
                  idx >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <div className="font-serif-editorial text-3xl sm:text-4xl text-[#E9CC74]">
                  {s.metric}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B89225]">
              Specialized Capabilities
            </span>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal text-[#091526]">
              Talent verticals within {data.shortTitle}.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.verticals.map((v, idx) => (
              <SpotlightCard
                key={v.title}
                dark={false}
                className="border border-[#E2E8F0] bg-[#F8FAFC] p-8 transition-colors hover:border-[#D4AF37]/60"
              >
                <div className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#D4AF37] mb-3">
                  0{idx + 1}
                </div>
                <h3 className="font-serif-editorial text-3xl font-normal text-[#091526]">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {v.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {v.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1 font-mono text-[10.5px] font-semibold text-[#8A6D14]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B89225]">
              Frequently Asked
            </span>
            <h2 className="mt-2 font-serif-editorial text-4xl text-[#091526]">
              Practice delivery details.
            </h2>
          </div>
          <div className="border-t border-[#E2E8F0] bg-white px-6 sm:px-8">
            {data.faqs.map((faq, idx) => (
              <FaqItem
                key={faq.q}
                index={idx}
                q={faq.q}
                a={faq.a}
                isOpen={openFaq === idx}
                onToggle={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
