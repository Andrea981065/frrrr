import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingCta } from './components/FloatingCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { ProcessSection } from './components/ProcessSection';
import { SecuritySection } from './components/SecuritySection';
import { ServicesSection } from './components/ServicesSection';
import { StrengthsSection } from './components/StrengthsSection';
import { VisibilitySection } from './components/VisibilitySection';

type ActiveView = 'home' | 'privacy';
type TransitionPhase = 'idle' | 'exiting' | 'entering';

const SECTION_IDS = [
  'servizi',
  'metodo',
  'perche-noi',
  'sicurezza',
  'faq',
  'visibilita',
  'contatti',
];

/** Scroll morbido con curva editoriale (rispetta prefers-reduced-motion). */
function smoothScrollToY(targetY: number, duration = 760) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 4) return;

  const startTime = performance.now();
  // easeOutQuint — partenza reattiva e atterraggio morbidissimo
  const ease = (t: number) => 1 - Math.pow(1 - t, 5);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

function getSectionTop(sectionId: string): number | null {
  const el = document.getElementById(sectionId);
  if (!el) return null;
  const headerOffset = 72;
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() =>
    typeof window !== 'undefined' && window.location.hash === '#privacy' ? 'privacy' : 'home'
  );
  const [viewKey, setViewKey] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionPulseId, setTransitionPulseId] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  // Stato in sola memoria volatile: zero cookie, zero localStorage, zero sessionStorage.
  const [floatDismissed, setFloatDismissed] = useState(false);

  const transitionTimerRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);

  const clearTransitionTimers = () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTransitionTimers();
  }, []);

  /** Esegue il cambio vista con dissolvenza ottica fluida e impulso luminoso superiore. */
  const performViewTransition = useCallback(
    (nextView: ActiveView, targetSection?: string) => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hashValue = nextView === 'privacy' ? '#privacy' : targetSection ? `#${targetSection}` : '';
      window.history.replaceState(null, '', hashValue || window.location.pathname);

      if (prefersReduced) {
        setActiveView(nextView);
        setViewKey((k) => k + 1);
        window.requestAnimationFrame(() => {
          if (targetSection) {
            const top = getSectionTop(targetSection);
            if (top !== null) window.scrollTo({ top, behavior: 'auto' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      setTransitionPulseId((id) => id + 1);
      setTransitionPhase('exiting');

      transitionTimerRef.current = window.setTimeout(() => {
        setActiveView(nextView);
        setViewKey((k) => k + 1);

        if (targetSection) {
          window.requestAnimationFrame(() => {
            const top = getSectionTop(targetSection);
            window.scrollTo({ top: top ?? 0, behavior: 'auto' });
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }

        window.requestAnimationFrame(() => {
          setTransitionPhase('entering');
          transitionTimerRef.current = window.setTimeout(() => {
            setTransitionPhase('idle');
            isTransitioningRef.current = false;
          }, 360);
        });
      }, 180);
    },
    []
  );

  const navigateHome = useCallback(
    (sectionId?: string) => {
      if (activeView === 'home') {
        if (sectionId) {
          window.history.replaceState(null, '', `#${sectionId}`);
          const top = getSectionTop(sectionId);
          if (top !== null) smoothScrollToY(top, 780);
        } else {
          window.history.replaceState(null, '', window.location.pathname);
          smoothScrollToY(0, 720);
        }
        return;
      }

      performViewTransition('home', sectionId);
    },
    [activeView, performViewTransition]
  );

  const navigatePrivacy = useCallback(() => {
    if (activeView === 'privacy') {
      smoothScrollToY(0, 620);
      return;
    }
    performViewTransition('privacy');
  }, [activeView, performViewTransition]);

  useEffect(() => {
    const onHashChange = () => {
      const nextView: ActiveView = window.location.hash === '#privacy' ? 'privacy' : 'home';
      if (nextView !== activeView) {
        performViewTransition(nextView);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeView, performViewTransition]);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0);
        setScrolled(y > 24);
        const heroEl = document.getElementById('hero');
        setPastHero(heroEl ? y > heroEl.offsetHeight * 0.55 : false);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeView, viewKey]);

  useEffect(() => {
    if (activeView !== 'home' || !('IntersectionObserver' in window)) {
      setContactVisible(false);
      return;
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    const contactEl = document.getElementById('contatti');
    let contactObserver: IntersectionObserver | null = null;
    if (contactEl) {
      contactObserver = new IntersectionObserver(
        (entries) => {
          setContactVisible(entries[0]?.isIntersecting ?? false);
        },
        { threshold: 0.12 }
      );
      contactObserver.observe(contactEl);
    }

    return () => {
      sectionObserver.disconnect();
      contactObserver?.disconnect();
    };
  }, [activeView, viewKey]);

  const showFloatingCta =
    activeView === 'home' && pastHero && !contactVisible && !floatDismissed && transitionPhase === 'idle';

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#111111]">
      {/* Indicatore lineare di avanzamento scorrimento */}
      <div
        aria-hidden="true"
        className="scroll-progress fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-[#2DD4BF] will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Sottile scia superiore durante il cambio vista */}
      {transitionPhase !== 'idle' && (
        <div key={`line-${transitionPulseId}`} aria-hidden="true" className="nav-energy-line" />
      )}

      <Header
        activeView={activeView}
        activeSection={activeSection}
        scrolled={scrolled}
        onNavigateHome={navigateHome}
        onNavigatePrivacy={navigatePrivacy}
      />

      <main
        key={viewKey}
        className={transitionPhase === 'exiting' ? 'view-exit' : 'view-enter'}
      >
        {activeView === 'home' ? (
          <>
            <Hero
              onContactClick={() => navigateHome('contatti')}
              onExploreClick={() => navigateHome('servizi')}
            />
            <ServicesSection />
            <ProcessSection />
            <StrengthsSection />
            <SecuritySection
              onOpenPrivacy={navigatePrivacy}
              onContactClick={() => navigateHome('contatti')}
            />
            <FaqSection />
            <VisibilitySection onContactClick={() => navigateHome('contatti')} />
            <ContactSection onOpenPrivacy={navigatePrivacy} />
          </>
        ) : (
          <PrivacyPolicyView onBackHome={navigateHome} />
        )}
      </main>

      <Footer onNavigateHome={navigateHome} onNavigatePrivacy={navigatePrivacy} />

      <FloatingCta
        visible={showFloatingCta}
        onContactClick={() => navigateHome('contatti')}
        onDismiss={() => setFloatDismissed(true)}
      />
    </div>
  );
}
