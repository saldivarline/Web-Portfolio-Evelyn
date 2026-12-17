import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { logoMain, logoMain2x, logoMainWebp, logoMain2xWebp } from '../assets';

interface NavbarProps {
  activeSection: string;
}

/**
 * Sticky Retro Y2K OS Taskbar Navigation.
 * Highlights the active section on scroll and collapses into a drawer on mobile.
 */
export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-plum-900 bg-peach-100/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Start / Brand Mark */}
        <a
          href="#hero"
          aria-label="Evelyn N. Saldivar — Back to top"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-900 bg-coral-300 px-2.5 py-1 font-display text-base font-bold tracking-tight text-plum-900 os-button-shadow sm:text-lg"
        >
          <picture className="shrink-0">
            <source
              srcSet={`${logoMainWebp} 1x, ${logoMain2xWebp} 2x`}
              type="image/webp"
            />
            <img
              src={logoMain}
              srcSet={`${logoMain} 1x, ${logoMain2x} 2x`}
              alt="Evelyn N. Saldivar ES logo"
              width={64}
              height={32}
              decoding="async"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </picture>
          <span className="hidden sm:inline">EvelynOS</span>
        </a>

        {/* Desktop Nav Pills */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 lg:flex">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-xl border-2 px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                  isActive
                    ? 'border-plum-900 bg-plum-900 text-peach-100 shadow-[2px_2px_0px_#F77870]'
                    : 'border-transparent text-plum-900 hover:border-plum-900 hover:bg-peach-200'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* System Tray Clock + Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <div
            aria-label="System clock"
            className="hidden items-center gap-2 rounded-xl border-2 border-plum-900 bg-surface px-3 py-1.5 font-mono text-xs font-medium text-plum-900 sm:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-coral-500" />
            <span>{clockText}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-plum-900 bg-lavender-300 px-3 py-1.5 font-mono text-xs font-medium text-plum-900 os-button-shadow lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t-2 border-plum-900 bg-surface px-4 py-3 lg:hidden"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 sm:grid-cols-4">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl border-2 border-plum-900 px-3 py-2 text-center font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-plum-900 text-peach-100'
                      : 'bg-peach-100 text-plum-900 hover:bg-peach-200'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
