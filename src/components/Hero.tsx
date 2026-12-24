import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import heroBg from '../assets/images/cato_hero_architecture_1798065461530.jpg';
import { HERO_STATS, ROTATING_WORDS } from '../data/content';

interface HeroProps {
  onContactClick: () => void;
  onExploreClick: () => void;
}

export function Hero({ onContactClick, onExploreClick }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          setParallaxY(Math.round(y * 0.18));
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="hero"
      className="dark-section relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0E0E0E] text-white"
    >
      {/* Immagine editoriale architettonica con parallax calibrato */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {!imgFailed ? (
          <img
            src={heroBg}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
            className="h-full w-full object-cover object-center opacity-55 will-change-transform"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_70%_40%,#262626_0%,#0E0E0E_70%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E]/95 via-[#0E0E0E]/72 to-[#0E0E0E]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-[#0E0E0E]/55" />
      </div>

      {/* Corpo centrale dell'Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-5 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium tracking-wide text-neutral-300 sm:mb-7 sm:text-sm">
            Software house indipendente · Disponibili per nuovi progetti
          </p>

          <h1 className="font-display text-[clamp(2.25rem,8vw,5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:leading-[1.04]">
            Costruiamo{' '}
            <span className="relative block align-bottom text-[#2DD4BF] sm:inline-grid">
              <span className="invisible col-start-1 row-start-1 hidden whitespace-nowrap sm:inline" aria-hidden="true">
                app desktop
              </span>
              {ROTATING_WORDS.map((word, index) => {
                const isActive = index === wordIndex;
                return (
                  <span
                    key={word}
                    className={`sm:col-start-1 sm:row-start-1 whitespace-nowrap transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'inline translate-y-0 opacity-100'
                        : 'pointer-events-none hidden translate-y-3 opacity-0 sm:inline'
                    }`}
                    aria-hidden={!isActive}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
            <br className="hidden sm:block" />{' '}
            <span className="block sm:inline">progettati per durare.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-neutral-300 sm:mt-8 sm:text-lg">
            Cato Enterprise trasforma le tue idee in siti web, applicazioni mobile e software
            desktop su misura — veloci, sicuri e conformi al GDPR fin dalla prima riga di codice,
            per farti lavorare senza rischi di sanzioni né vulnerabilità.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-white px-7 py-3.5 text-sm font-semibold text-[#0E0E0E] transition-colors duration-150 hover:bg-neutral-200 whitespace-nowrap sm:w-auto cursor-pointer"
            >
              Contattaci ora
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/10 whitespace-nowrap sm:w-auto cursor-pointer"
            >
              Scopri cosa facciamo
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Fascia inferiore a tutta larghezza con metriche chiave */}
      <div className="relative z-10 border-t border-white/12 bg-[#0E0E0E]/65">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 px-5 sm:px-8 md:grid-cols-4 lg:px-10">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-5 sm:py-6 md:py-7 ${
                idx < 2 ? 'border-b border-white/10 md:border-b-0' : ''
              } ${idx % 2 === 1 ? 'border-l border-white/10 pl-5 sm:pl-6' : 'pr-4'} ${
                idx > 0 ? 'md:border-l md:border-white/10 md:pl-6 lg:pl-8' : 'md:pl-0'
              }`}
            >
              <div className="font-display text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-neutral-400 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
