import { ArrowRight, X } from 'lucide-react';

interface FloatingCtaProps {
  visible: boolean;
  onContactClick: () => void;
  onDismiss: () => void;
}

export function FloatingCta({ visible, onContactClick, onDismiss }: FloatingCtaProps) {
  return (
    <div
      className={`floating-cta fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:right-6 sm:bottom-6 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      aria-hidden={!visible}
    >
      <div className="flex items-center border border-white/20 bg-[#0E0E0E]/92 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={onContactClick}
          tabIndex={visible ? 0 : -1}
          className="inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap sm:px-5 cursor-pointer"
        >
          Contattaci ora
          <ArrowRight className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onDismiss}
          tabIndex={visible ? 0 : -1}
          aria-label="Nascondi il pulsante di contatto"
          className="flex h-11 w-11 items-center justify-center border-l border-white/15 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
