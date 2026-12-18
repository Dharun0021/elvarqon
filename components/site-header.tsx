'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Cpu,
  Globe2,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react'

const serviceItems = [
  {
    title: 'IT & Tech Staffing',
    href: '/services/it-staffing',
    description: 'Cloud & DevOps, Full-Stack, AI/Data Science, ERP/SAP & Cybersecurity.',
    icon: Cpu,
  },
  {
    title: 'Non-IT & Corporate Staffing',
    href: '/services/non-it-staffing',
    description: 'Finance, Healthcare & Life Sciences, Supply Chain, HR & Executive Search.',
    icon: Briefcase,
  },
  {
    title: 'US Staffing & Workforce',
    href: '/services/us-staffing',
    description: 'W2, Corp-to-Corp (C2C), 1099, Contract-to-Hire, Bench Sales & Compliance.',
    icon: ShieldCheck,
  },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isServiceActive = pathname.startsWith('/services')

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      {/* Executive Utility Bar */}
      <div className="bg-[#091526] text-white border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between text-xs tracking-wide">
          <div className="flex items-center gap-2 text-slate-300">
            <Globe2 className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Global Talent Delivery: India Hub &amp; United States Operations</span>
          </div>
          <a
            href="mailto:contact@elvarqon.com"
            className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-[#D4AF37] transition-colors"
          >
            contact@elvarqon.com
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 shrink-0 group"
          aria-label="Elvarqon Technologies Home"
        >
          <span
            className="relative flex w-9 h-9 items-center justify-center gap-[3px] border border-[#D4AF37] bg-[#091526] transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <span className="w-1 h-3 bg-white -skew-x-[20deg]" />
            <span className="w-1 h-5 bg-[#D4AF37] -skew-x-[20deg]" />
            <span className="w-1 h-6 bg-white -skew-x-[20deg]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-[15px] font-bold tracking-[0.14em] text-[#091526]">
              ELVARQON
            </span>
            <span className="text-[9px] font-semibold tracking-[0.26em] text-[#0F2342]/75 uppercase">
              TECHNOLOGIES
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#091526]" aria-label="Main navigation">
          <Link
            href="/"
            className={`transition-colors hover:text-[#B89225] ${
              pathname === '/' ? 'text-[#091526] font-semibold' : 'text-slate-700'
            }`}
          >
            Home
          </Link>

          {/* Services Mega-Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors hover:text-[#B89225] cursor-pointer ${
                isServiceActive ? 'text-[#091526] font-semibold' : 'text-slate-700'
              }`}
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#D4AF37]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[640px]">
                <div className="bg-white border border-slate-200 shadow-2xl shadow-[#091526]/12 p-6 grid grid-cols-1 gap-3">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2342]/70">
                      Enterprise Staffing Verticals
                    </span>
                    <Link
                      href="/contact"
                      className="text-xs font-semibold text-[#B89225] hover:text-[#091526] inline-flex items-center gap-1"
                    >
                      Request Custom Search <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {serviceItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-start gap-4 p-3.5 border border-transparent hover:border-[#D4AF37]/50 hover:bg-[#F8FAFC] transition-all"
                        >
                          <div className="w-10 h-10 shrink-0 flex items-center justify-center border border-[#D4AF37]/40 bg-[#091526] text-[#D4AF37]">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-heading font-semibold text-[15px] text-[#091526] group-hover:text-[#0F2342]">
                                {item.title}
                              </span>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#D4AF37] transition-colors" />
                            </div>
                            <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#industries"
            className="text-slate-700 hover:text-[#B89225] transition-colors"
          >
            Industries
          </Link>

          <Link
            href="/services/us-staffing"
            className={`transition-colors hover:text-[#B89225] ${
              pathname === '/services/us-staffing' ? 'text-[#091526] font-semibold' : 'text-slate-700'
            }`}
          >
            US Staffing
          </Link>

          <Link
            href="/about"
            className={`transition-colors hover:text-[#B89225] ${
              pathname === '/about' ? 'text-[#091526] font-semibold' : 'text-slate-700'
            }`}
          >
            About &amp; Leadership
          </Link>

          <Link
            href="/contact"
            className={`transition-colors hover:text-[#B89225] ${
              pathname === '/contact' ? 'text-[#091526] font-semibold' : 'text-slate-700'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact?tab=hire"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-semibold text-sm tracking-wide transition-colors shadow-sm"
          >
            Hire Talent
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 text-[#091526] hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-6 space-y-4 shadow-xl">
          <Link href="/" className="block py-2 text-base font-semibold text-[#091526]">
            Home
          </Link>

          <div className="border-y border-slate-100 py-2">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#091526]"
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 space-y-2 pb-2">
                {serviceItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-1.5 text-[15px] text-slate-700 hover:text-[#B89225]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/#industries" className="block py-2 text-base font-semibold text-[#091526]">
            Industries
          </Link>
          <Link href="/services/us-staffing" className="block py-2 text-base font-semibold text-[#091526]">
            US Staffing
          </Link>
          <Link href="/about" className="block py-2 text-base font-semibold text-[#091526]">
            About &amp; Leadership
          </Link>
          <Link href="/contact" className="block py-2 text-base font-semibold text-[#091526]">
            Contact
          </Link>

          <Link
            href="/contact?tab=hire"
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-semibold text-base"
          >
            Hire Talent
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  )
}
