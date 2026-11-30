import { motion } from 'framer-motion';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 border-b border-[#F4F1EA]/10 pb-6 md:mb-16"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs tracking-widest text-[#C8FF00]">/{number}</span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F1EA] sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="max-w-md text-sm leading-relaxed text-[#8E8E93] md:text-right">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
