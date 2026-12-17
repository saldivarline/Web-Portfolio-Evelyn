import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Minus, Square, X, RotateCcw } from 'lucide-react';

interface OSWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  titleBarVariant?: 'plum' | 'lavender' | 'coral';
  badge?: string;
  /** Optional interactive window controls (minimize/close) */
  interactiveControls?: boolean;
  delay?: number;
}

/**
 * Retro Y2K Operating System Window Card.
 * Features a stylized title bar, functional minimize/close-restore controls,
 * thick plum borders, hard offset shadow, and scroll pop-in animation.
 */
export function OSWindow({
  title,
  children,
  className = '',
  bodyClassName = 'p-5 sm:p-6',
  titleBarVariant = 'plum',
  badge,
  interactiveControls = true,
  delay = 0,
}: OSWindowProps) {
  const [minimized, setMinimized] = useState(false);
  const [closed, setClosed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const titleBarStyles = {
    plum: 'bg-plum-900 text-peach-100 os-titlebar-pattern',
    lavender: 'bg-lavender-300 text-plum-900',
    coral: 'bg-coral-300 text-plum-900',
  }[titleBarVariant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col overflow-hidden rounded-2xl border-[2.5px] border-plum-900 bg-surface os-window-shadow transition-shadow duration-200 ${
        expanded ? 'ring-4 ring-lavender-300/80' : ''
      } ${className}`}
    >
      {/* Window Title Bar */}
      <div
        className={`flex items-center justify-between gap-3 border-b-[2.5px] border-plum-900 px-3.5 py-2.5 sm:px-4 ${titleBarStyles}`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 shrink-0 rounded-sm border-[1.5px] border-current bg-coral-400"
          />
          <span className="truncate font-mono text-xs font-medium tracking-wide sm:text-sm">
            {title}
          </span>
          {badge && (
            <span className="hidden rounded-full border border-plum-900 bg-peach-100 px-2 py-0.5 font-mono text-[11px] font-medium text-plum-900 sm:inline-block">
              {badge}
            </span>
          )}
        </div>

        {/* Classic Window Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            disabled={!interactiveControls}
            onClick={() => {
              if (closed) setClosed(false);
              setMinimized((prev) => !prev);
            }}
            aria-label={minimized ? `Restore ${title}` : `Minimize ${title}`}
            title={minimized ? 'Restore window' : 'Minimize window'}
            className="flex h-6 w-6 items-center justify-center rounded-md border-[1.5px] border-plum-900 bg-peach-100 text-plum-900 transition-colors hover:bg-lavender-300 disabled:cursor-default disabled:opacity-80"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={2.75} />
          </button>
          <button
            type="button"
            disabled={!interactiveControls}
            onClick={() => {
              setClosed(false);
              setMinimized(false);
              setExpanded((prev) => !prev);
            }}
            aria-label={expanded ? `Un-highlight ${title}` : `Highlight ${title}`}
            title={expanded ? 'Normal frame' : 'Highlight window'}
            className="flex h-6 w-6 items-center justify-center rounded-md border-[1.5px] border-plum-900 bg-lavender-300 text-plum-900 transition-colors hover:bg-peach-200 disabled:cursor-default disabled:opacity-80"
          >
            <Square className="h-3 w-3" strokeWidth={2.75} />
          </button>
          <button
            type="button"
            disabled={!interactiveControls}
            onClick={() => setClosed(true)}
            aria-label={`Hide ${title}`}
            title="Minimize to tray"
            className="flex h-6 w-6 items-center justify-center rounded-md border-[1.5px] border-plum-900 bg-coral-400 text-plum-900 transition-colors hover:bg-coral-500 disabled:cursor-default disabled:opacity-80"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.75} />
          </button>
        </div>
      </div>

      {/* Window Body */}
      {closed ? (
        <div className="flex flex-col items-center justify-between gap-3 bg-peach-100/70 px-5 py-5 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-xs text-plum-900 sm:text-sm">
            Window <span className="font-semibold">{title}</span> was tucked away.
          </p>
          <button
            type="button"
            onClick={() => {
              setClosed(false);
              setMinimized(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-plum-900 bg-lavender-300 px-3 py-1.5 font-mono text-xs font-medium text-plum-900 os-button-shadow"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restore
          </button>
        </div>
      ) : minimized ? (
        <div className="flex items-center justify-between bg-peach-100/50 px-4 py-2.5 font-mono text-xs text-plum-900">
          <span>Minimized — click &ldquo;-&rdquo; to expand {title}</span>
          <button
            type="button"
            onClick={() => setMinimized(false)}
            className="underline decoration-coral-500 underline-offset-2 hover:text-coral-500"
          >
            Expand
          </button>
        </div>
      ) : (
        <div className={bodyClassName}>{children}</div>
      )}
    </motion.div>
  );
}
