import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, Moon, Sun } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/cn';
import { useEnquiryModal } from '@/components/Modal';
import { useTheme } from '@/lib/theme';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openModal } = useEnquiryModal();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-navy-100 bg-white/95 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      )}
    >
      <nav
        aria-label="Main navigation"
        className="container-site flex h-16 items-center justify-between gap-6 py-2 sm:h-18 sm:py-2.5"
      >
        <a href="#home" className="shrink-0" aria-label="Swiftsite Studio home">
          <Logo className="h-11 w-11 sm:h-12 sm:w-12" />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_LINKS.filter((l) => l.href !== '#contact').map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-navy-700 transition-colors hover:bg-electric-50 hover:text-electric-700 lg:px-3"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            onClick={() => openModal('business')}
            className="btn-primary !min-h-0 whitespace-nowrap !px-5 !py-2.5"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-lg p-2 text-navy-800 transition-colors hover:bg-electric-50 lg:hidden"
        >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden border-navy-100 bg-white transition-[max-height] duration-300 lg:hidden',
          open ? 'max-h-[560px] border-t' : 'max-h-0'
        )}
      >
        <ul className="container-site flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-base font-medium text-navy-800 transition-colors hover:bg-electric-50 hover:text-electric-700"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pb-2 pt-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openModal('business');
              }}
              className="btn-primary w-full"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: 'light' | 'dark'; onToggle: () => void }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy-700 transition-colors hover:bg-electric-50 hover:text-electric-700 dark:text-navy-100 dark:hover:bg-navy-800 dark:hover:text-electric-300"
    >
      {isDark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}
