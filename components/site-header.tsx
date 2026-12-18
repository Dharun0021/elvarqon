"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { EASE_LUXE, PRACTICES } from "./elvarqon-data";
import { ElvarqonLogo } from "./elvarqon-ui";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (path: string) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    router.push(path);
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services", hasDropdown: true },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 transition-all duration-300"
      onMouseLeave={() => setServicesOpen(false)}
    >
      <div
        style={{
          background:
            scrolled || servicesOpen || mobileMenuOpen
              ? "linear-gradient(135deg, rgba(9, 21, 38, 0.86) 0%, rgba(15, 35, 66, 0.80) 100%)"
              : "linear-gradient(135deg, rgba(9, 21, 38, 0.68) 0%, rgba(15, 35, 66, 0.60) 100%)",
          backdropFilter: "blur(20px) saturate(160%)",
          WebkitBackdropFilter: "blur(20px) saturate(160%)",
          borderColor:
            scrolled || servicesOpen || mobileMenuOpen
              ? "rgba(255, 255, 255, 0.22)"
              : "rgba(255, 255, 255, 0.14)",
        }}
        className={`relative mx-auto max-w-7xl transition-all duration-300 border ${
          scrolled || servicesOpen || mobileMenuOpen
            ? "shadow-[0_20px_55px_rgba(9,21,38,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] py-3 px-5 sm:px-7"
            : "shadow-[0_12px_36px_rgba(9,21,38,0.25),inset_0_1px_0_rgba(255,255,255,0.14)] py-3.5 px-5 sm:px-7"
        }`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => {
              setServicesOpen(false);
              setMobileMenuOpen(false);
            }}
            className="text-left focus:outline-none cursor-pointer"
            aria-label="Elvarqon Technologies Home"
          >
            <ElvarqonLogo darkBg />
          </Link>

          <nav className="hidden lg:flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-1.5 py-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            {navItems.map((item) => {
              const isActive = item.hasDropdown
                ? pathname.startsWith("/services")
                : pathname === item.path;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.hasDropdown) setServicesOpen(true);
                  }}
                >
                  <button
                    onClick={() => {
                      if (item.hasDropdown) {
                        setServicesOpen((p) => !p);
                      } else {
                        navigate(item.path);
                      }
                    }}
                    className={`relative flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold tracking-[0.03em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#091526]"
                        : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:text-[#F2D98D]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9CC74] shadow-[0_0_20px_rgba(212,175,55,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`relative z-10 h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/contact?practice=IT+Staffing")}
              className="hidden sm:inline-flex items-center gap-2 border border-[#D4AF37]/80 bg-[#D4AF37]/15 backdrop-blur-md px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2D98D] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#091526] cursor-pointer"
            >
              <span>Submit Requisition</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="lg:hidden p-2 text-white border border-white/20 bg-white/10 hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_LUXE }}
              className="hidden lg:block mt-4 border-t border-white/15 pt-5 pb-2"
            >
              <div className="grid grid-cols-3 gap-4">
                {Object.values(PRACTICES).map((practice) => (
                  <button
                    key={practice.id}
                    onClick={() => navigate(practice.route)}
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.07)",
                      borderColor: "rgba(255, 255, 255, 0.14)",
                    }}
                    className="group text-left border p-4 hover:border-[#D4AF37] hover:bg-white/[0.12] transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#D4AF37]">
                        {practice.index} · {practice.code}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8] group-hover:text-[#D4AF37] transition-colors" />
                    </div>
                    <div className="font-serif-editorial text-lg text-white">
                      {practice.shortTitle}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200 line-clamp-2">
                      {practice.subcopy}
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_LUXE }}
              className="lg:hidden overflow-hidden border-t border-white/15 mt-3 pt-4 pb-2 space-y-2"
            >
              <button
                onClick={() => navigate("/")}
                className="block w-full text-left px-3 py-2.5 text-sm font-medium text-white hover:text-[#D4AF37] cursor-pointer"
              >
                Home
              </button>
              <div className="px-3 py-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4AF37] mb-2">
                  Practices
                </div>
                <div className="space-y-1 pl-2 border-l border-white/15">
                  {Object.values(PRACTICES).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => navigate(p.route)}
                      className="block w-full text-left py-1.5 text-sm text-slate-200 hover:text-[#D4AF37] cursor-pointer"
                    >
                      {p.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => navigate("/about")}
                className="block w-full text-left px-3 py-2.5 text-sm font-medium text-white hover:text-[#D4AF37] cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => navigate("/contact")}
                className="block w-full text-left px-3 py-2.5 text-sm font-medium text-white hover:text-[#D4AF37] cursor-pointer"
              >
                Contact
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
