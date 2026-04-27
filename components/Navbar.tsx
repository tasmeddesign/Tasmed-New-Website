'use client'

import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  type Variants,
} from 'framer-motion'
import { Menu, Search, X } from 'lucide-react'

// ─── Constants ────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'About Us',        href: '#about' },
  { label: 'Divisions',       href: '#divisions' },
  { label: 'Manufacturing',   href: '#manufacturing' },
  { label: 'Global Presence', href: '#global' },
  { label: 'Careers',         href: '#careers' },
  { label: 'Contact',         href: '#contact' },
] as const

// Typed as a 4-tuple so Framer Motion's TypeScript types accept it as a cubic-bezier
const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1]

// ─── Animation Variants ───────────────────────────────────────────────────────

const drawerVariants: Variants = {
  hidden:  { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0,   transition: { duration: 0.32, ease: EASE } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.22, ease: EASE } },
}

// Custom (stagger) variant — i is the link index passed via `custom` prop
const linkVariants: Variants = {
  hidden:  { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.045, duration: 0.22, ease: EASE },
  }),
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [isScrolled, setIsScrolled]     = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  // Switch to frosted-white state once scrolled 60px past the top
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 60)
  })

  // Close drawer when the viewport grows past the mobile breakpoint
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setIsMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Prevent background scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  return (
    <>
      {/* ── Main Header ───────────────────────────────────────────────────── */}
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        // backdropFilter animates via CSS style to include the -webkit prefix
        // without triggering Framer Motion's narrow TargetAndTransition type
        style={{
          backdropFilter:       isScrolled ? 'blur(18px)' : 'blur(0px)',
          WebkitBackdropFilter: isScrolled ? 'blur(18px)' : 'blur(0px)',
          transition:
            'backdrop-filter 0.38s cubic-bezier(0.4,0,0.2,1), -webkit-backdrop-filter 0.38s cubic-bezier(0.4,0,0.2,1)',
        }}
        animate={{
          // Transparent over hero → near-opaque white when scrolled
          backgroundColor: isScrolled ? 'rgba(255,255,255,0.97)' : 'rgba(0,0,0,0)',
          // Cool-tinted shadow appears with the white bg
          boxShadow: isScrolled
            ? '0 2px 32px rgba(0, 59, 122, 0.10)'
            : '0 0 0px rgba(0, 0, 0, 0)',
        }}
        transition={{ duration: 0.38, ease: EASE }}
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 h-[72px] lg:h-20 flex items-center justify-between gap-6">

          {/* Logo ──────────────────────────────────────────────────── */}
          {/* Playfair weight + gold period = editorial presence; dot is the Lupin warmth cue */}
          <motion.a
            href="/"
            animate={{ color: isScrolled ? '#003B7A' : '#ffffff' }}
            transition={{ duration: 0.32, ease: EASE }}
            className="font-heading text-[1.625rem] font-bold tracking-tight leading-none flex-shrink-0"
            aria-label="TasMed Lab — home"
          >
            TasMed<span className="text-gold">.</span>
          </motion.a>

          {/* Desktop Nav ───────────────────────────────────────────── */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9 flex-1 justify-end"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={[
                  'relative font-body text-sm font-medium tracking-wide group',
                  'transition-colors duration-300',
                  isScrolled
                    ? 'text-text-muted hover:text-primary'
                    : 'text-white/75 hover:text-white',
                ].join(' ')}
              >
                {link.label}
                {/* Gold underline grows left→right on hover */}
                <span
                  className={[
                    'absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-pill bg-gold',
                    'scale-x-0 group-hover:scale-x-100 origin-left',
                    'transition-transform duration-300',
                  ].join(' ')}
                />
              </a>
            ))}
          </nav>

          {/* Right Actions ─────────────────────────────────────────── */}
          <div className="flex items-center gap-1 flex-shrink-0">

            {/* Search */}
            <motion.button
              aria-label="Open search"
              animate={{ color: isScrolled ? '#5A6A7A' : 'rgba(255,255,255,0.75)' }}
              whileHover={{ color: isScrolled ? '#003B7A' : '#ffffff', scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center w-9 h-9 rounded-full"
            >
              <Search size={18} strokeWidth={1.75} />
            </motion.button>

            {/* Hamburger — mobile only; icon spins from Menu → X on toggle */}
            <motion.button
              aria-label={isMobileOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-drawer"
              animate={{ color: isScrolled ? '#0D1B2A' : '#ffffff' }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full"
              onClick={() => setIsMobileOpen((o) => !o)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileOpen ? 'x' : 'menu'}
                  initial={{ rotate: -45, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate:  45, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex"
                >
                  {isMobileOpen
                    ? <X    size={21} strokeWidth={1.75} />
                    : <Menu size={21} strokeWidth={1.75} />
                  }
                </motion.span>
              </AnimatePresence>
            </motion.button>

          </div>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-drawer"
            key="drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-x-0 top-0 z-40 lg:hidden pt-[72px] pb-7 bg-white/[0.98] backdrop-blur-xl shadow-card-hover"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-[1200px] px-6 flex flex-col"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={() => setIsMobileOpen(false)}
                  className={[
                    'flex items-center justify-between',
                    'font-body text-[0.9375rem] font-medium text-text-dark',
                    'py-[1.05rem] border-b border-off-white last:border-0',
                    'hover:text-primary transition-colors duration-300',
                  ].join(' ')}
                >
                  {link.label}
                  <span className="text-text-muted text-base leading-none select-none">›</span>
                </motion.a>
              ))}

              {/* Search stub — keeps mobile UX complete without a separate sheet */}
              <motion.div
                custom={NAV_LINKS.length}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                className="mt-5 flex items-center gap-3 px-4 py-3 rounded-card bg-off-white cursor-text"
                role="button"
                aria-label="Search"
              >
                <Search size={15} strokeWidth={1.75} className="text-text-muted flex-shrink-0" />
                <span className="font-body text-sm text-text-muted select-none">
                  Search TasMed Lab…
                </span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Backdrop Overlay ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 bg-text-dark/40 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
