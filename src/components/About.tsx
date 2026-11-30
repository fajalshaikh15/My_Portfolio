import { motion } from 'framer-motion';
import { aboutContent } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="border-b border-[#F4F1EA]/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader
          number={aboutContent.sectionNumber}
          title={aboutContent.title}
          subtitle="B.Tech Artificial Intelligence & Machine Learning (2026–2030)"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-serif text-2xl leading-snug text-[#F4F1EA] sm:text-3xl md:text-4xl">
              {aboutContent.leadStatement}
            </p>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#A1A1AA]">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="divide-y divide-[#F4F1EA]/10 border border-[#F4F1EA]/10 bg-[#111113]">
              {aboutContent.focusAreas.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[#8E8E93]">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-[#F4F1EA]">{item.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
