"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useInView,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EASE_LUXE } from "./elvarqon-data";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-[#B89225] via-[#F2D98D] to-[#D4AF37]"
    />
  );
}

export function AmbientOrbs({ subtle = false }: { subtle?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{
          x: [0, 42, -18, 0],
          y: [0, -28, 30, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full blur-[110px] ${
          subtle ? "opacity-20" : "opacity-35"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.42) 0%, rgba(15,35,66,0) 70%)",
        }}
      />
      <motion.div
        animate={{
          x: [0, -36, 24, 0],
          y: [0, 32, -20, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-1/3 -left-32 h-[480px] w-[480px] rounded-full blur-[120px] ${
          subtle ? "opacity-25" : "opacity-45"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(28,68,128,0.65) 0%, rgba(9,21,38,0) 72%)",
        }}
      />
    </div>
  );
}

export function SpotlightCard({
  children,
  className = "",
  onClick,
  dark = true,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
    const rotateY = (x / rect.width - 0.5) * 6;
    const rotateX = -(y / rect.height - 0.5) * 6;
    setTilt({ rotateX, rotateY });
  };

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rotateX: 0, rotateY: 0 });
      }}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ transformPerspective: 900 }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: dark
            ? `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212,175,55,0.16), transparent 65%)`
            : `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212,175,55,0.12), transparent 65%)`,
        }}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          dark
            ? "bg-gradient-to-r from-transparent via-white/30 to-transparent"
            : "bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1.6,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function GoldShimmerButton({
  children,
  onClick,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#D4AF37] via-[#E5C663] to-[#D4AF37] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#091526] shadow-[0_8px_30px_rgba(212,175,55,0.28)] transition-shadow hover:shadow-[0_12px_40px_rgba(212,175,55,0.45)] cursor-pointer ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </motion.button>
  );
}

export function ElvarqonLogo({ darkBg = true }: { darkBg?: boolean }) {
  return (
    <div className="group flex items-center gap-3 select-none">
      <span
        className="relative flex w-9 h-9 items-center justify-center gap-[3px] border border-[#D4AF37] bg-[#091526] transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <span className="w-1 h-3 bg-white -skew-x-[20deg]" />
        <span className="w-1 h-5 bg-[#D4AF37] -skew-x-[20deg]" />
        <span className="w-1 h-6 bg-white -skew-x-[20deg]" />
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-sans text-[15.5px] font-semibold tracking-[0.24em] ${
            darkBg ? "text-white" : "text-[#091526]"
          }`}
        >
          ELVARQON
        </span>
        <span className="mt-1 font-sans text-[9px] font-semibold tracking-[0.34em] text-[#D4AF37]">
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}

export function FaqItem({
  q,
  a,
  isOpen,
  onToggle,
  index,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className="border-b border-[#E2E8F0]">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-[#D4AF37]">
            0{index + 1}
          </span>
          <span className="text-[16px] font-medium text-[#091526] group-hover:text-[#B89225] transition-colors">
            {q}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#475569] transition-transform duration-300 ${
            isOpen ? "rotate-180 text-[#D4AF37]" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_LUXE }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-8 pr-6 text-sm leading-relaxed text-[#475569]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
