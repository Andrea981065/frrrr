import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeView: 'home' | 'privacy';
  activeSection: string;
  scrolled: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onNavigatePrivacy: () => void;
}

const NAV_ITEMS = [
  { id: 'servizi', label: 'Servizi' },
  { id: 'metodo', label: 'Metodo' },
  { id: 'sicurezza', label: 'Sicurezza' },
  { id: 'faq', label: 'FAQ' },
  { id: 'visibilita', label: 'Visibilità' },
];

export function Header({
  activeView,
  activeSection,
  scrolled,
  onNavigateHome,
  onNavigatePrivacy,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header
      className={`dark-section fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen || activeView === 'privacy'
          ? 'bg-[#0E0E0E]/92 backdrop-blur-md border-b border-white/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:h-18 sm:gap-6 sm:px-8 lg:gap-8 lg:px-10">
        {/* Zona 1: Wordmark singolo su una riga */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onNavigateHome();
          }}
          className="min-h-[44px] font-display text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer sm:text-lg"
          aria-label="Cato Enterprise — torna all'inizio"
        >
          Cato Enterprise
        </button>

        {/* Zona 2: 5 link essenziali su una riga */}
        <nav
          className="hidden md:flex items-center gap-4 text-sm font-medium text-neutral-300 lg:gap-7"
          aria-label="Navigazione principale"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeView === 'home' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isCurrent ? 'true' : undefined}
                className={`nav-underline py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isCurrent ? 'text-white' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zona 3: 1 sola azione primaria */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contatti')}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center bg-white px-4 py-2 text-sm font-semibold text-[#0E0E0E] transition-colors duration-150 hover:bg-neutral-200 whitespace-nowrap shrink-0 cursor-pointer lg:px-5 lg:py-2.5"
          >
            Contattaci
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/50 md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigazione mobile"
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/12 bg-[#0E0E0E] px-5 pt-4 pb-6 sm:px-8 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex min-h-[52px] items-center justify-between py-3.5 text-left text-base font-medium text-neutral-200 hover:text-white cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigatePrivacy();
              }}
              className="flex min-h-[52px] items-center justify-between py-3.5 text-left text-base font-medium text-neutral-300 hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('contatti')}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-white px-6 py-3.5 text-sm font-semibold text-[#0E0E0E] cursor-pointer"
          >
            Contattaci ora
          </button>
        </nav>
      )}
    </header>
  );
}
