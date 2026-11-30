import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { contactContent, personalInfo } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubActivity } from './GitHubActivity';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader number="07" title="Contact" />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h3 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F4F1EA] sm:text-5xl md:text-6xl">
              {contactContent.headline}
            </h3>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
              {contactContent.subtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 bg-[#C8FF00] px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[#F4F1EA]/20 bg-[#111113] px-5 py-3.5 font-mono text-xs text-[#F4F1EA] transition-colors hover:border-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C8FF00]" />
                    <span className="text-[#C8FF00]">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{personalInfo.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="divide-y divide-[#F4F1EA]/10 border border-[#F4F1EA]/12 bg-[#111113]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center justify-between p-5 transition-colors hover:bg-[#17171A]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#C8FF00]" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8E8E93]">
                      Email
                    </span>
                    <span className="text-sm font-medium text-[#F4F1EA]">
                      {personalInfo.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E8E93] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8FF00]" />
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 transition-colors hover:bg-[#17171A]"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#C8FF00]" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8E8E93]">
                      GitHub
                    </span>
                    <span className="text-sm font-medium text-[#F4F1EA]">
                      github.com/{personalInfo.githubUsername}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E8E93] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8FF00]" />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 transition-colors hover:bg-[#17171A]"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#C8FF00]" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8E8E93]">
                      LinkedIn
                    </span>
                    <span className="text-sm font-medium text-[#F4F1EA]">
                      Fajal Shaikh
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8E8E93] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8FF00]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Live GitHub Profile & Repository Snapshot */}
        <GitHubActivity />
      </div>
    </section>
  );
}
