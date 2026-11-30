import { personalInfo } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#F4F1EA]/10 bg-[#0A0A0B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center md:px-12">
        <div className="flex items-center gap-3">
          <span className="font-display text-base font-bold text-[#F4F1EA]">
            {personalInfo.initials}
            <span className="text-[#C8FF00]">.</span>
          </span>
          <span className="font-mono text-xs text-[#8E8E93]">
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
          </span>
        </div>

        <a
          href="#home"
          className="editorial-link font-mono text-xs uppercase tracking-widest text-[#8E8E93] transition-colors hover:text-[#C8FF00]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
