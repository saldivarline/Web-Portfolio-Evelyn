import { ArrowUp, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

/** Retro OS Footer with copyright and Back to Top button */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-8 border-t-[3px] border-plum-900 bg-plum-900 text-peach-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold tracking-wide">
            {portfolioData.owner.name}
          </p>
          <p className="mt-0.5 flex items-center justify-center gap-1.5 font-mono text-xs text-peach-200 sm:justify-start">
            <span>&copy; {new Date().getFullYear()} Evelyn N. Saldivar</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              Built with <Heart className="h-3 w-3 fill-coral-400 text-coral-400" /> in Bukidnon
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-peach-100 bg-coral-400 px-4 py-2 font-mono text-xs font-medium text-plum-900 shadow-[3px_3px_0px_#CDB8FF] transition-transform hover:-translate-y-0.5 hover:bg-coral-300"
        >
          <ArrowUp className="h-4 w-4" />
          <span>Back to top</span>
        </button>
      </div>
    </footer>
  );
}
