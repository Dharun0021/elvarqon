"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { PRACTICES } from "./elvarqon-data";
import { ElvarqonLogo } from "./elvarqon-ui";

export function SiteFooter() {
  const router = useRouter();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  return (
    <footer className="bg-[#091526] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-5">
            <ElvarqonLogo darkBg />
            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-xs">
              Enterprise talent acquisition, executive search, and US–India
              workforce solutions built for global organizations.
            </p>
          </div>
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
              Practices
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              {Object.values(PRACTICES).map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => router.push(p.route)}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    {p.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
              Company
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => router.push("/")}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => router.push("/about")}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => router.push("/contact")}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
              Briefings
            </div>
            {newsletterSubscribed ? (
              <p className="text-xs text-[#E9CC74]">
                Subscribed to quarterly talent briefings.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setNewsletterSubscribed(true);
                }}
                className="flex border border-white/15 bg-white/[0.04]"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full bg-transparent px-3 py-2.5 text-xs text-white placeholder-[#94A3B8] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#091526] transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <span>
            &copy; {new Date().getFullYear()} Elvarqon Technologies. All rights
            reserved.
          </span>
          <span>New York · Dallas · Bengaluru · Hyderabad</span>
        </div>
      </div>
    </footer>
  );
}
