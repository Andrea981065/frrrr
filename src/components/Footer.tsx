import { CONTACT } from '../data/content';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigatePrivacy: () => void;
}

export function Footer({ onNavigateHome, onNavigatePrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dark-section bg-[#0E0E0E] pt-16 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-neutral-300 sm:pt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 sm:gap-12 sm:pb-16 md:grid-cols-12">
          <div className="sm:col-span-2 md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="font-display text-xl font-semibold tracking-tight text-white cursor-pointer"
            >
              Cato Enterprise
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Software house indipendente: progettiamo e sviluppiamo siti web, app mobile e
              applicazioni desktop su misura con conformità GDPR nativa e cybersecurity
              integrata.
            </p>
            <p className="mt-6 text-xs font-medium text-[#2DD4BF]">
              Nessun cookie · Nessun tracciamento · Nessuna richiesta a terzi
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-4 text-sm font-semibold text-white">Contatti diretti</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={CONTACT.phoneHref}
                className="w-fit py-1 text-neutral-300 transition-colors hover:text-white tabular-nums"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.emailHref}
                className="w-fit break-all py-1 text-neutral-300 transition-colors hover:text-white"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-sm font-semibold text-white">Esplora</h4>
            <div className="flex flex-col gap-3 text-sm">
              <button
                type="button"
                onClick={() => onNavigateHome('servizi')}
                className="w-fit py-1 text-neutral-300 transition-colors hover:text-white cursor-pointer"
              >
                Servizi
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('metodo')}
                className="w-fit py-1 text-neutral-300 transition-colors hover:text-white cursor-pointer"
              >
                Metodo
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('sicurezza')}
                className="w-fit py-1 text-neutral-300 transition-colors hover:text-white cursor-pointer"
              >
                GDPR e Sicurezza
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('visibilita')}
                className="w-fit py-1 text-neutral-300 transition-colors hover:text-white cursor-pointer"
              >
                SEO e Visibilità
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('contatti')}
                className="w-fit py-1 text-neutral-300 transition-colors hover:text-white cursor-pointer"
              >
                Contatti
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <span>© {currentYear} Cato Enterprise · Tutti i diritti riservati.</span>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onNavigatePrivacy}
              className="nav-underline py-1 text-neutral-300 hover:text-white cursor-pointer"
            >
              Privacy e Cookie Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="py-1 text-neutral-300 transition-colors hover:text-white cursor-pointer"
            >
              Torna su
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
