import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, FileCode2, GitPullRequest } from 'lucide-react';
import {
  saiContributions,
  saiForkUrl,
  saiRepositoryUrl,
  type PRStatus,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const statusBadge: Record<PRStatus, { label: string; classes: string }> = {
  open: {
    label: 'OPEN — UNDER REVIEW',
    classes: 'border-[#C8FF00]/40 bg-[#C8FF00]/10 text-[#C8FF00]',
  },
  merged: {
    label: 'MERGED',
    classes: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
  },
  closed: {
    label: 'CLOSED',
    classes: 'border-[#F4F1EA]/20 bg-[#F4F1EA]/5 text-[#8E8E93]',
  },
};

export function Contributions() {
  const [expandedPr, setExpandedPr] = useState<number | null>(saiContributions[0].prNumber);

  const togglePr = (prNumber: number) => {
    setExpandedPr((prev) => (prev === prNumber ? null : prNumber));
  };

  return (
    <section id="contributions" className="border-b border-[#F4F1EA]/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader
          number="03"
          title="S&AI Open-Source Contributions"
          subtitle="Verified pull requests submitted to S-AI-Projects/jq with Task IDs, code modifications, and technical rationales."
        />

        {/* Verification Summary Strip */}
        <div className="mb-10 grid gap-px border border-[#F4F1EA]/10 bg-[#F4F1EA]/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#111113] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E8E93]">
              Upstream Repository
            </span>
            <a
              href={saiRepositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center gap-1.5 font-display text-lg font-semibold text-[#F4F1EA] hover:text-[#C8FF00]"
            >
              <span>S-AI-Projects/jq</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="bg-[#111113] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E8E93]">
              Verified Open PRs
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-[#C8FF00]">
              {saiContributions.length}
              <span className="ml-2 font-mono text-xs font-normal text-[#8E8E93]">
                (#104 — #113)
              </span>
            </p>
          </div>

          <div className="bg-[#111113] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E8E93]">
              Submission Date
            </span>
            <p className="mt-2 font-mono text-base text-[#F4F1EA]">2026-11-22</p>
          </div>

          <div className="bg-[#111113] p-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E8E93]">
              Personal Fork
            </span>
            <a
              href={saiForkUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center gap-1.5 font-mono text-sm text-[#F4F1EA] hover:text-[#C8FF00]"
            >
              <span>fajalshaikh15/jq</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive PR List */}
        <div className="divide-y divide-[#F4F1EA]/10 border border-[#F4F1EA]/10 bg-[#111113]">
          {saiContributions.map((pr) => {
            const isExpanded = expandedPr === pr.prNumber;
            const badge = statusBadge[pr.status];

            return (
              <article key={pr.prNumber} className="transition-colors hover:bg-[#17171A]/40">
                <div className="flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-[#F4F1EA]/20 bg-[#0A0A0B] px-2.5 py-0.5 font-mono text-xs font-medium text-[#F4F1EA]">
                        {pr.taskId}
                      </span>
                      <span className="font-mono text-xs text-[#8E8E93]">
                        PR #{pr.prNumber}
                      </span>
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                      <span className="font-mono text-xs text-[#8E8E93]">
                        {pr.exercise}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#F4F1EA] sm:text-xl">
                      {pr.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => togglePr(pr.prNumber)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-2 border border-[#F4F1EA]/15 bg-[#0A0A0B] px-3.5 py-2 font-mono text-xs text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'Technical Details'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <a
                      href={pr.prUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C8FF00] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0B] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                    >
                      <GitPullRequest className="h-3.5 w-3.5" />
                      <span>VIEW PULL REQUEST ↗</span>
                    </a>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-[#F4F1EA]/10 bg-[#0A0A0B]/60"
                    >
                      <div className="grid gap-6 p-6 md:grid-cols-12">
                        <div className="space-y-4 md:col-span-7">
                          <div>
                            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                              Problem Addressed
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                              {pr.problemAddressed}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                              Code &amp; Documentation Modifications
                            </h4>
                            <ul className="mt-2 space-y-1.5 text-sm text-[#F4F1EA]/90">
                              {pr.whatModified.map((mod, idx) => (
                                <li key={idx} className="flex gap-2.5">
                                  <span className="font-mono text-xs text-[#C8FF00]">—</span>
                                  <span>{mod}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8FF00]">
                              Technical Rationale
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                              {pr.technicalRationale}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4 md:col-span-5">
                          <div className="border border-[#F4F1EA]/10 bg-[#111113] p-4">
                            <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#8E8E93]">
                              <FileCode2 className="h-3.5 w-3.5 text-[#C8FF00]" />
                              <span>Files Changed</span>
                            </h4>
                            <ul className="mt-2.5 space-y-1 font-mono text-xs text-[#F4F1EA]">
                              {pr.filesChanged.map((file) => (
                                <li key={file} className="truncate">
                                  {file}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="border border-[#F4F1EA]/10 bg-[#111113] p-4">
                            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#8E8E93]">
                              Verification Outcome
                            </h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#F4F1EA]/90">
                              {pr.verificationSummary}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {pr.skillsDemonstrated.map((skill) => (
                              <span
                                key={skill}
                                className="border border-[#F4F1EA]/15 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          {pr.branchUrl && (
                            <a
                              href={pr.branchUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C8FF00] hover:underline"
                            >
                              <span>Inspect check.py on fork branch</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
