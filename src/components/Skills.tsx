import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { skillCategories, type SkillLevel } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const levelStyles: Record<SkillLevel, string> = {
  'Building with': 'border-[#C8FF00]/40 text-[#C8FF00]',
  Practicing: 'border-[#F4F1EA]/25 text-[#F4F1EA]',
  Exploring: 'border-[#F4F1EA]/15 text-[#A1A1AA]',
  'Familiar with': 'border-[#F4F1EA]/15 text-[#8E8E93]',
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>(skillCategories[0].id);

  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedCategory) ?? skillCategories[0];

  return (
    <section id="skills" className="border-b border-[#F4F1EA]/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader
          number="02"
          title="Skills & Evidence"
          subtitle="Every skill listed below links directly to verified repositories, pull requests, or code."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Interactive Category Selector */}
          <div className="lg:col-span-4">
            <div className="flex flex-col border border-[#F4F1EA]/10 bg-[#111113]">
              {skillCategories.map((cat, idx) => {
                const isSelected = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center justify-between border-b border-[#F4F1EA]/10 px-5 py-4 text-left transition-colors last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C8FF00] ${
                      isSelected
                        ? 'bg-[#17171A] text-[#F4F1EA]'
                        : 'text-[#8E8E93] hover:bg-[#17171A]/50 hover:text-[#F4F1EA]'
                    }`}
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-[#C8FF00]">
                        0{idx + 1}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-semibold">
                        {cat.category}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#8E8E93]">
                      {cat.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#8E8E93]">
              {activeCategory.description}
            </p>
          </div>

          {/* Evidence-Backed Skills List */}
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="divide-y divide-[#F4F1EA]/10 border border-[#F4F1EA]/10 bg-[#111113]">
              {activeCategory.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#17171A]/60 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                        {skill.name}
                      </h3>
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          levelStyles[skill.level]
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-[#8E8E93]">
                      {skill.context}
                    </p>
                  </div>

                  <a
                    href={skill.evidence.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[#F4F1EA]/15 bg-[#0A0A0B] px-3.5 py-2 font-mono text-xs text-[#F4F1EA] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                  >
                    <span>{skill.evidence.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
