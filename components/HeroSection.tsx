'use client'

import { motion, type Variants } from 'framer-motion'
import { ChevronRight, Shield } from 'lucide-react'

// ─── Constants ────────────────────────────────────────────────────────────────

// Typed as a 4-tuple — required by Framer Motion's cubic-bezier Easing type
const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1]

// ─── Animation Variants ───────────────────────────────────────────────────────

// Stagger wrapper — no visual properties, just controls timing
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
}

// Each child fades in and rises 30px
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

// ─── Geometric SVG Pattern ────────────────────────────────────────────────────
// Staggered hex-ish dot grid + decorative hexagon outlines for depth.
// All coordinates are absolute px — SVG stretches to fill the section.
function GeometricPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Pseudo-hex dot grid: main dots on corners/midpoints, smaller offset dots on off-rows */}
        <pattern id="hex-dots" x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="0"  cy="0"  r="1.2" fill="white" />
          <circle cx="22" cy="0"  r="1.2" fill="white" />
          <circle cx="44" cy="0"  r="1.2" fill="white" />
          <circle cx="11" cy="22" r="0.8" fill="white" opacity="0.55" />
          <circle cx="33" cy="22" r="0.8" fill="white" opacity="0.55" />
          <circle cx="0"  cy="44" r="1.2" fill="white" />
          <circle cx="22" cy="44" r="1.2" fill="white" />
          <circle cx="44" cy="44" r="1.2" fill="white" />
        </pattern>
      </defs>

      {/* Dot fill — near-invisible; adds micro-texture without competing with content */}
      <rect width="100%" height="100%" fill="url(#hex-dots)" opacity="0.045" />

      {/* Large hexagon outlines — top-right corner; echoes pharma/molecular geometry */}
      <g stroke="white" fill="none" strokeWidth="0.75">
        <polygon points="1430,180 1290,419 1010,419 870,180 1010,-59 1290,-59"  opacity="0.06" />
        <polygon points="1560,400 1455,585 1245,585 1140,400 1245,215 1455,215" opacity="0.04" />
        {/* Partial hex bleeding off the bottom-left — anchors the lower-left corner */}
        <polygon points="140,900 60,980 -100,980 -180,840 -100,700 60,700"     opacity="0.03" />
      </g>

      {/* Diagonal accent rays — top-right; creates a subtle sense of light source */}
      <g stroke="white" strokeWidth="0.4" opacity="0.032">
        <line x1="640"  y1="0" x2="1440" y2="460" />
        <line x1="750"  y1="0" x2="1440" y2="380" />
        <line x1="860"  y1="0" x2="1440" y2="280" />
      </g>
    </svg>
  )
}

// ─── Glowing CSS Orb ──────────────────────────────────────────────────────────
// Three concentric radial-gradient layers simulate a lit sphere.
// SVG orbital rings and floating particles complete the composition.
// Zero images — pure CSS + SVG.
function GlowOrb() {
  return (
    <motion.div
      className="relative w-[340px] h-[340px] lg:w-[420px] lg:h-[420px] xl:w-[500px] xl:h-[500px]"
      // Gentle vertical float — breathes life into the static composition
      animate={{ y: [-14, 14, -14] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Layer 1 — Wide ambient glow; establishes the halo */}
      <div
        className="absolute -inset-16 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(10,132,208,0.25) 0%, transparent 65%)' }}
      />

      {/* Layer 2 — Tighter secondary glow; adds richness near the sphere */}
      <div
        className="absolute -inset-5 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,87,168,0.48) 0%, transparent 68%)' }}
      />

      {/* Layer 3 — Main sphere body; off-centre highlight creates 3-D illusion */}
      <div
        className="absolute inset-[10%] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(28,163,220,0.92) 0%, #0057A8 28%, #003B7A 58%, #001228 100%)',
          boxShadow:
            '0 0 90px rgba(10,132,208,0.45), 0 0 180px rgba(0,87,168,0.16), inset 0 0 60px rgba(0,18,40,0.5)',
        }}
      />

      {/* Specular highlight — top-left; simulates a directional light source */}
      <div
        className="absolute inset-[10%] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at 30% 24%, rgba(255,255,255,0.19) 0%, transparent 46%)',
        }}
      />

      {/* SVG orbital rings — 2-D rings in different planes for a planetary feel */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer dashed orbit — slow clockwise rotation */}
        <motion.circle
          cx="250" cy="250" r="240"
          stroke="#0A84D0" strokeWidth="0.8" strokeDasharray="8 18" opacity="0.22"
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        {/* Tilted inner ellipse — simulates a ring at ~72° vertical tilt */}
        <motion.ellipse
          cx="250" cy="250" rx="198" ry="67"
          stroke="white" strokeWidth="0.5" strokeDasharray="5 22" opacity="0.14"
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        {/* Fine inner ring — structural detail */}
        <circle cx="250" cy="250" r="164" stroke="white" strokeWidth="0.35" opacity="0.07" />
      </svg>

      {/* Floating particles — each has an independent rhythm for organic feel */}

      {/* Particle A — top-right, light-blue, largest */}
      <motion.div
        className="absolute top-[13%] right-[15%] w-3 h-3 rounded-full bg-light-blue"
        animate={{ y: [-8, 8, -8], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ boxShadow: '0 0 14px rgba(10,132,208,0.95), 0 0 4px #fff' }}
      />

      {/* Particle B — bottom-left, mid-blue */}
      <motion.div
        className="absolute bottom-[18%] left-[11%] w-2 h-2 rounded-full bg-mid-blue"
        animate={{ y: [7, -7, 7], opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ boxShadow: '0 0 10px rgba(0,87,168,0.9)' }}
      />

      {/* Particle C — right edge, gold — the one warm note on a cold palette */}
      <motion.div
        className="absolute top-[44%] right-[3%] w-2.5 h-2.5 rounded-full bg-gold"
        animate={{ x: [-5, 5, -5], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{ boxShadow: '0 0 14px rgba(200,168,75,0.95)' }}
      />

      {/* Particle D — top-left, white micro-dot */}
      <motion.div
        className="absolute top-[30%] left-[7%] w-1.5 h-1.5 rounded-full bg-white"
        animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.5, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        style={{ boxShadow: '0 0 8px rgba(255,255,255,0.75)' }}
      />
    </motion.div>
  )
}

// ─── Animated Scroll Line ─────────────────────────────────────────────────────
// A gliding light along a vertical track is more elegant than a bouncing arrow.
function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
    >
      <span className="font-body text-[10px] text-white/28 tracking-[0.28em] uppercase select-none">
        Scroll
      </span>
      {/* Track */}
      <div className="relative w-px h-12 bg-white/14 overflow-hidden rounded-full">
        {/* Gliding light — loops from top to bottom */}
        <motion.div
          className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-white/55 to-transparent"
          animate={{ y: ['-100%', '300%'] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
        />
      </div>
    </motion.div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-hero overflow-hidden flex items-center"
      aria-label="TasMed Lab — hero"
    >
      {/* ── Background Layers ──────────────────────────────────────────── */}

      <GeometricPattern />

      {/* Top-centre bloom — lifts the midpoint, prevents a flat gradient feel */}
      <div
        className="absolute inset-x-0 top-0 h-[58%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(10,132,208,0.14) 0%, transparent 100%)',
        }}
      />

      {/* Bottom vignette — blends the section into whatever follows */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,31,77,0.45))' }}
      />

      {/* ── Content Grid ───────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-10 w-full py-36 lg:py-0 min-h-screen flex items-center">
        <div className="w-full grid lg:grid-cols-[1fr_auto] gap-12 xl:gap-16 items-center">

          {/* ── Left Column: Content ─────────────────────────────────── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-7 max-w-[560px]"
          >
            {/* 1 · Trust badge */}
            <motion.div variants={fadeUp}>
              <span className="badge-trust">
                <Shield size={10} aria-hidden="true" />
                Trusted by Doctors Across India
              </span>
            </motion.div>

            {/* 2 · Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-heading text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] text-white font-bold leading-[1.08] tracking-tight"
            >
              A Commitment Towards a{' '}
              {/* Gradient "Healthier Life" — key phrase gets visual emphasis */}
              <span className="text-gradient-hero">Healthier Life</span>
            </motion.h1>

            {/* 3 · Subline */}
            <motion.p
              variants={fadeUp}
              className="font-body text-[1.0625rem] lg:text-[1.125rem] text-white/60 leading-relaxed max-w-[430px]"
            >
              Delivering quality medicines for chronic ailments across{' '}
              <strong className="text-white/85 font-medium">20+ states</strong>{' '}
              with GMP certified manufacturing.
            </motion.p>

            {/* 4 · CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              {/* Gold primary — stands out strongly against the dark blue */}
              <a
                href="#divisions"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-pill bg-gold font-body font-semibold text-[0.9375rem] text-primary tracking-wide whitespace-nowrap transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5 hover:shadow-gold"
              >
                Explore Divisions
                <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
              </a>

              {/* Ghost — white border, recedes behind the gold CTA */}
              <a href="#about" className="btn-ghost whitespace-nowrap">
                Our Story
              </a>
            </motion.div>

            {/* Trust metrics — three fast-read stats; adds credibility below the CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-8 pt-5 border-t border-white/10"
            >
              {[
                { value: '20+', label: 'States' },
                { value: '15+', label: 'Years' },
                { value: 'GMP', label: 'Certified' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span className="font-heading text-[1.75rem] font-bold text-white leading-none">
                    {stat.value}
                  </span>
                  <span className="font-body text-[0.65rem] text-white/38 tracking-[0.2em] uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right Column: Orb ────────────────────────────────────── */}
          {/* Hidden on mobile — content alone fills the viewport cleanly */}
          <motion.div
            className="hidden lg:flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          >
            <GlowOrb />
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  )
}
