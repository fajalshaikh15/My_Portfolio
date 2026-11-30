import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const categories = ['All', 'Web Application', 'Open-Source Engineering', 'Security & AI Concept'];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>(projects[0].id);

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="border-b border-[#F4F1EA]/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader
          number="04"
          title="Selected Projects"
          subtitle="Verified repositories and engineering work with honest attribution and technical architecture."
        />

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`border px-4 py-2 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                  isActive
                    ? 'border-[#C8FF00] bg-[#C8FF00] font-semibold text-[#0A0A0B]'
                    : 'border-[#F4F1EA]/15 bg-[#111113] text-[#8E8E93] hover:border-[#F4F1EA]/40 hover:text-[#F4F1EA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Editorial Project Layouts */}
        <div className="space-y-8">
          {filtered.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const isConcept = project.status === 'Concept / In Exploration';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="border border-[#F4F1EA]/12 bg-[#111113]"
              >
                <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-12">
                  {/* Left: Editorial Overview */}
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs text-[#C8FF00]">
                          0{index + 1}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wider text-[#8E8E93]">
                          {project.category}
                        </span>
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            isConcept
                              ? 'border-amber-400/30 text-amber-300'
                              : 'border-[#C8FF00]/30 text-[#C8FF00]'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F4F1EA] sm:text-3xl md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#F4F1EA]/12 bg-[#0A0A0B] px-3 py-1 font-mono text-xs text-[#F4F1EA]/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-[#F4F1EA] px-4 py-2.5 font-mono text-xs font-semibold text-[#0A0A0B] transition-colors hover:bg-[#C8FF00]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-[#F4F1EA]/20 bg-[#0A0A0B] px-4 py-2.5 font-mono text-xs text-[#F4F1EA] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live / Upstream</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === project.id ? null : project.id))
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 border border-[#F4F1EA]/15 px-4 py-2.5 font-mono text-xs text-[#8E8E93] transition-colors hover:border-[#F4F1EA]/40 hover:text-[#F4F1EA]"
                        >
                          <span>{isExpanded ? 'Close Case Study' : 'Read Case Study'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Architectural Preview Panel */}
                  <div className="flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0A0A0B] p-6 lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#F4F1EA]/10 pb-3">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93]">
                          System Highlights
                        </span>
                        <span className="font-mono text-[10px] text-[#C8FF00]">
                          {project.year}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-3">
                        {project.previewHighlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center justify-between border-b border-[#F4F1EA]/5 pb-2.5 font-mono text-xs text-[#F4F1EA]"
                          >
                            <span>{highlight}</span>
                            <span className="text-[#C8FF00]">●</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4">
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8E8E93]">
                        Role
                      </span>
                      <span className="mt-1 block text-sm font-medium text-[#F4F1EA]">
                        {project.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expandable Case Study */}
                {isExpanded && (
                  <div className="border-t border-[#F4F1EA]/10 bg-[#0A0A0B]/70 p-6 md:p-10">
                    <div className="grid gap-8 md:grid-cols-2">
                      <div className="space-y-5">
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                            Problem Statement
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            {project.problemStatement}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                            Solution &amp; Architecture
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            {project.solutionOverview}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-sm text-[#F4F1EA]/90">
                            {project.architectureWorkflow.map((step) => (
                              <li key={step} className="flex gap-2.5">
                                <span className="font-mono text-xs text-[#C8FF00]">→</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                            Individual Contribution
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#F4F1EA]/90">
                            {project.individualContribution}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                            Challenges
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            {project.challenges}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                            What I Learned
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            {project.learned}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
