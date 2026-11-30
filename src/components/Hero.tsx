import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { heroContent, personalInfo } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[#F4F1EA]/10 bg-editorial-grid pt-28 pb-12 md:pt-36 md:pb-16"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#C8FF00]/[0.04] blur-[120px]"
      />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/10 pb-5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E8E93]">
            {heroContent.eyebrow}
          </span>

          {personalInfo.availability.active && (
            <div className="inline-flex items-center gap-2.5 border border-[#F4F1EA]/12 bg-[#111113] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF00] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF00]" />
              </span>
              <span className="font-mono text-[11px] text-[#F4F1EA]/90">
                {personalInfo.availability.status}
              </span>
            </div>
          )}
        </motion.div>

        {/* Main Editorial Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#C8FF00]">
                {personalInfo.name}
              </span>
              <span className="text-[#F4F1EA]/25">/</span>
              <span className="text-sm text-[#8E8E93]">{personalInfo.role}</span>
            </motion.div>

            {/* Oversized Expressive Headline */}
            <h1 className="font-display text-[clamp(2.75rem,7.2vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#F4F1EA]">
              {heroContent.headlineLines.map((line, idx) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.14 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {line}
                  {idx === heroContent.headlineLines.length - 1 && (
                    <>
                      {' '}
                      <span className="font-serif font-normal italic text-[#C8FF00]">
                        {heroContent.accentWord}
                      </span>
                    </>
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {heroContent.intro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contributions"
                className="group inline-flex items-center gap-2.5 bg-[#C8FF00] px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                <span>{heroContent.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#F4F1EA]/20 bg-[#111113] px-6 py-3.5 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                {heroContent.secondaryCta}
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-12 w-12 items-center justify-center border border-[#F4F1EA]/15 bg-[#111113] text-[#F4F1EA] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-12 w-12 items-center justify-center border border-[#F4F1EA]/15 bg-[#111113] text-[#F4F1EA] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Lightweight Architectural SVG Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-4 lg:flex lg:justify-end"
          >
            <div className="relative flex h-80 w-80 items-center justify-center border border-[#F4F1EA]/12 bg-[#111113]/70 p-6">
              <svg
                viewBox="0 0 240 240"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C8FF00" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#F4F1EA" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                {/* Outer Coordinate Frame */}
                <circle
                  cx="120"
                  cy="120"
                  r="96"
                  fill="none"
                  stroke="rgba(244,241,234,0.12)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                {/* Rotating Kinetic Ring */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r="74"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="160 320"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '120px', originY: '120px' }}
                />
                {/* Inner Isometric Diamond */}
                <motion.polygon
                  points="120,46 184,120 120,194 56,120"
                  fill="none"
                  stroke="rgba(244,241,234,0.22)"
                  strokeWidth="1"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '120px', originY: '120px' }}
                />
                <circle cx="120" cy="120" r="5" fill="#C8FF00" />
              </svg>

              {/* Corner Coordinates */}
              <span className="absolute top-3 left-3 font-mono text-[10px] text-[#8E8E93]">
                AI &amp; ML
              </span>
              <span className="absolute top-3 right-3 font-mono text-[10px] text-[#8E8E93]">
                2026—2030
              </span>
              <span className="absolute bottom-3 left-3 font-mono text-[10px] text-[#C8FF00]">
                S&amp;AI // OSS
              </span>
              <span className="absolute bottom-3 right-3 font-mono text-[10px] text-[#8E8E93]">
                18.52° N
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Meta & Scroll Indicator */}
      <div className="mx-auto mt-16 flex w-full max-w-7xl items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#8E8E93]">
          <MapPin className="h-3.5 w-3.5 text-[#C8FF00]" />
          <span>{personalInfo.location}</span>
        </div>

        <a
          href="#about"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8E8E93] transition-colors hover:text-[#F4F1EA]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
}
