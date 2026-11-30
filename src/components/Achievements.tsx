import { motion } from 'framer-motion';
import { achievements } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  return (
    <section id="achievements" className="border-b border-[#F4F1EA]/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader number="05" title="Achievements" />

        <div className="divide-y divide-[#F4F1EA]/10 border-y border-[#F4F1EA]/10">
          {achievements.map((title, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-baseline justify-between py-7 transition-colors hover:bg-[#111113]/60 md:px-4"
            >
              <div className="flex items-baseline gap-6 md:gap-10">
                <span className="font-mono text-xs text-[#C8FF00]">
                  0{index + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F1EA] transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl md:text-4xl">
                  {title}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="hidden font-mono text-xs text-[#8E8E93] opacity-0 transition-opacity group-hover:opacity-100 sm:inline-block"
              >
                —
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
