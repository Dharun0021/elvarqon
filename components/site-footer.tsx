import Link from 'next/link'
import { ArrowUpRight, Globe2, Mail, MapPin } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="bg-[#091526] text-white border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span
                className="relative flex w-9 h-9 items-center justify-center gap-[3px] border border-[#D4AF37] bg-[#0F2342]"
                aria-hidden="true"
              >
                <span className="w-1 h-3 bg-white -skew-x-[20deg]" />
                <span className="w-1 h-5 bg-[#D4AF37] -skew-x-[20deg]" />
                <span className="w-1 h-6 bg-white -skew-x-[20deg]" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-[15px] font-bold tracking-[0.14em] text-white">
                  ELVARQON
                </span>
                <span className="text-[9px] font-semibold tracking-[0.26em] text-slate-300 uppercase">
                  TECHNOLOGIES
                </span>
              </span>
            </Link>

            <p className="text-[15px] leading-relaxed text-slate-300 max-w-sm">
              Elvarqon Technologies Private Limited is an enterprise talent acquisition and global staffing partner serving US and international organizations across IT, Non-IT, and executive mandates.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="mailto:contact@elvarqon.com"
                className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-[#D4AF37] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                contact@elvarqon.com
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Staffing Verticals
            </h3>
            <ul className="space-y-3 text-[15px] text-slate-300">
              <li>
                <Link href="/services/it-staffing" className="hover:text-white transition-colors">
                  IT &amp; Tech Staffing
                </Link>
              </li>
              <li>
                <Link href="/services/non-it-staffing" className="hover:text-white transition-colors">
                  Non-IT &amp; Corporate Staffing
                </Link>
              </li>
              <li>
                <Link href="/services/us-staffing" className="hover:text-white transition-colors">
                  US Staffing &amp; Workforce
                </Link>
              </li>
              <li>
                <Link href="/#engagement-models" className="hover:text-white transition-colors">
                  Engagement Models &amp; RPO
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Company
            </h3>
            <ul className="space-y-3 text-[15px] text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Requisition
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Footprint Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Global Delivery Hubs
            </h3>
            <div className="space-y-3.5 text-[15px] text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">United States Operations</div>
                  <div className="text-sm text-slate-400">Client Alignment, W2, C2C &amp; 1099</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">India Delivery Hub</div>
                  <div className="text-sm text-slate-400">24/7 Sourcing &amp; Technical Vetting</div>
                </div>
              </div>
              <Link
                href="/contact?tab=hire"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-semibold text-sm transition-colors"
              >
                Hire Talent
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Elvarqon Technologies Private Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>India &middot; United States</span>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#D4AF37] transition-colors"
              aria-label="Elvarqon Technologies on LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
