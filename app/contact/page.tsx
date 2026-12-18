"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
} from "lucide-react";
import { AmbientOrbs, GoldShimmerButton } from "@/components/elvarqon-ui";

function ContactPortalContent() {
  const searchParams = useSearchParams();
  const initialPractice = searchParams.get("practice") || "IT Staffing";

  const [inquiryType, setInquiryType] = useState("requisition");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    practice: initialPractice,
    engagement: "Contract",
    summary: "",
  });
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, practice: initialPractice }));
  }, [initialPractice]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `ELV-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFormData({
      fullName: "",
      email: "",
      company: "",
      practice: initialPractice,
      engagement: "Contract",
      summary: "",
    });
  };

  return (
    <div className="relative overflow-hidden bg-[#091526] bg-arch-grid min-h-screen pt-36 pb-24 lg:pt-44">
      <AmbientOrbs />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 text-white space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-[#D4AF37]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  Contact &amp; Requisition Portal
                </span>
              </div>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl font-normal leading-tight text-white">
                Start a confidential conversation.
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                Submit an active hiring requisition or connect with our US and
                India executive desks. All inquiries receive a structured
                response within one business day.
              </p>
            </div>

            <div className="space-y-5 border-t border-white/10 pt-8 text-sm">
              {[
                {
                  icon: Mail,
                  label: "Enterprise Desk",
                  value: "hello@elvarqon.com",
                },
                {
                  icon: MapPin,
                  label: "United States",
                  value: "New York · Dallas · Austin",
                },
                {
                  icon: Building2,
                  label: "India Delivery Hubs",
                  value: "Bengaluru · Hyderabad · Chennai",
                },
                {
                  icon: Clock,
                  label: "Response SLA",
                  value: "Within 1 business day · 4h urgent escalation",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 border border-white/10 bg-white/[0.03] backdrop-blur-md p-4"
                >
                  <Icon className="h-5 w-5 text-[#D4AF37] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                      {label}
                    </div>
                    <div className="mt-1 text-slate-100">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-slate-200 bg-white p-8 sm:p-10 lg:p-12 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <AnimatePresence mode="wait">
                {submittedRef ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center space-y-5 text-[#091526]"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#D4AF37] bg-[#D4AF37]/15 text-[#B89225]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B89225]">
                      Request Received
                    </div>
                    <h2 className="font-serif-editorial text-4xl text-[#091526]">
                      Thank you, {formData.fullName || "Partner"}.
                    </h2>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-[#475569]">
                      Your{" "}
                      {inquiryType === "requisition"
                        ? `${formData.practice} requisition`
                        : "general inquiry"}{" "}
                      has been routed to our practice leadership team.
                    </p>
                    <div className="mx-auto max-w-xs border border-[#D4AF37]/50 bg-[#F8FAFC] py-4 px-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                        Reference Number
                      </div>
                      <div className="mt-1 font-mono text-lg font-semibold tracking-wider text-[#091526]">
                        {submittedRef}
                      </div>
                    </div>
                    <div className="pt-4">
                      <button
                        onClick={resetForm}
                        className="inline-flex items-center gap-2 border border-[#091526] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#091526] hover:bg-[#091526] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Submit Another Request</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 border border-slate-200 bg-[#F8FAFC] p-1">
                      {["requisition", "general"].map((type) => {
                        const active = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`relative py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                              active
                                ? "text-white"
                                : "text-[#475569] hover:text-[#091526]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-tab-pill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 bg-[#091526]"
                              />
                            )}
                            <span className="relative z-10">
                              {type === "requisition"
                                ? "Client Requisition"
                                : "General Inquiry"}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fullName: e.target.value,
                            })
                          }
                          placeholder="Jane Anderson"
                          className="w-full border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#091526] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="jane@enterprise.com"
                          className="w-full border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#091526] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Meridian Systems Inc."
                        className="w-full border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#091526] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {inquiryType === "requisition" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2">
                            Practice Area
                          </label>
                          <select
                            value={formData.practice}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                practice: e.target.value,
                              })
                            }
                            className="w-full border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#091526] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                          >
                            <option value="IT Staffing">IT Staffing</option>
                            <option value="Non-IT Staffing">
                              Non-IT Staffing
                            </option>
                            <option value="US Staffing">US Staffing</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2">
                            Engagement Model
                          </label>
                          <select
                            value={formData.engagement}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                engagement: e.target.value,
                              })
                            }
                            className="w-full border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#091526] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                          >
                            <option value="Contract">Contract</option>
                            <option value="Permanent">Permanent</option>
                            <option value="Dedicated Team">
                              Dedicated Team
                            </option>
                          </select>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569] mb-2">
                        {inquiryType === "requisition"
                          ? "Role / Requirement Summary *"
                          : "Message *"}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.summary}
                        onChange={(e) =>
                          setFormData({ ...formData, summary: e.target.value })
                        }
                        placeholder={
                          inquiryType === "requisition"
                            ? "Outline key skills, location/remote policy, target start date, and headcount..."
                            : "How can our team assist your organization?"
                        }
                        className="w-full border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#091526] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <GoldShimmerButton type="submit" className="w-full">
                      <span>
                        {inquiryType === "requisition"
                          ? "Submit Requisition"
                          : "Send Inquiry"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </GoldShimmerButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#091526]" />}>
      <ContactPortalContent />
    </Suspense>
  );
}
