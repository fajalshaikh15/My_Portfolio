import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F4F1EA]/10 bg-[#0A0A0B]/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-12"
      >
        {/* Custom Typographic Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
          aria-label={`${personalInfo.name} — Back to top`}
        >
          <span className="font-display text-xl font-extrabold tracking-tight text-[#F4F1EA]">
            {personalInfo.initials}
            <span className="text-[#C8FF00]">.</span>
          </span>
          <span className="hidden border-l border-[#F4F1EA]/15 pl-2.5 font-mono text-[11px] uppercase tracking-widest text-[#8E8E93] transition-colors group-hover:text-[#F4F1EA] sm:inline-block">
            {personalInfo.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative px-3 py-2 text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                    isActive ? 'text-[#C8FF00]' : 'text-[#8E8E93] hover:text-[#F4F1EA]'
                  }`}
                >
                  <span className="mr-1 font-mono text-[10px] opacity-60">{item.number}</span>
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-[#C8FF00]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Quick Action + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-[#F4F1EA]/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F1EA] transition-all hover:border-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#0A0A0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] sm:inline-flex"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/15 bg-[#111113] text-[#F4F1EA] transition-colors hover:border-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-b border-[#F4F1EA]/10 bg-[#0A0A0B]/95 px-6 pb-8 pt-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#F4F1EA]/10">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between py-3.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-[#C8FF00]' : 'text-[#F4F1EA] hover:text-[#C8FF00]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#8E8E93]">{item.number}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
