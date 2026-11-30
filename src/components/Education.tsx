import { motion } from 'framer-motion';
import { education } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="border-b border-[#F4F1EA]/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader number="06" title="Education" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 border border-[#F4F1EA]/12 bg-[#111113] p-8 md:grid-cols-12 md:items-center md:p-12"
        >
          <div className="md:col-span-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF00]">
              {education.timeline}
            </span>
          </div>

          <div className="md:col-span-9">
            <h3 className="font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl">
              {education.degree}
            </h3>
            <p className="mt-2 font-serif text-xl italic text-[#A1A1AA] sm:text-2xl">
              {education.field}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
