'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode
  delay?: number
  duration?: number
  yOffset?: number
}

/**
 * Slow, graceful scroll-triggered entrance for sections and cards.
 */
export function FadeUpSlow({
  children,
  delay = 0,
  duration = 0.95,
  yOffset = 28,
  className = '',
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Slow-motion horizontal entrance from the left side.
 */
export function SlideInLeft({
  children,
  delay = 0,
  duration = 1.05,
  className = '',
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Slow-motion horizontal entrance from the right side.
 */
export function SlideInRight({
  children,
  delay = 0,
  duration = 1.05,
  className = '',
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Immediate mount entrance for above-the-fold hero content.
 */
export function HeroReveal({
  children,
  delay = 0,
  duration = 1.0,
  yOffset = 22,
  className = '',
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface FloatProps extends HTMLMotionProps<'div'> {
  children: ReactNode
  amplitude?: number
  duration?: number
  delay?: number
}

/**
 * Continuous slow-motion vertical floating animation for imagery & visual badges.
 */
export function FloatSlow({
  children,
  amplitude = 10,
  duration = 6.5,
  delay = 0,
  className = '',
  ...props
}: FloatProps) {
  return (
    <motion.div
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Luxury card wrapper with slow scroll entrance and smooth hover elevation.
 */
export function FloatCard({
  children,
  delay = 0,
  className = '',
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.85,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
