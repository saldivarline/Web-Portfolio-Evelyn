import { motion, useReducedMotion } from 'framer-motion';
import {
  decoSparkleLarge,
  decoSparkleLargeWebp,
  decoSparkleCluster,
  decoSparkleClusterWebp,
  iconChat,
  iconChatWebp,
} from '../assets';

interface IconProps {
  className?: string;
  size?: number;
}

/** Four-point Y2K sparkle star with plum outline */
export function SparkleStar({
  className = '',
  size = 24,
  fill = '#CDB8FF',
}: IconProps & { fill?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z"
        fill={fill}
        stroke="#3B1D5A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Retro desktop pixel-style folder icon */
export function PixelFolderIcon({ className = '', size = 28 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 8C3 6.34315 4.34315 5 6 5H12.5L15 8H26C27.6569 8 29 9.34315 29 11V24C29 25.6569 27.6569 27 26 27H6C4.34315 27 3 25.6569 3 24V8Z"
        fill="#F79B95"
        stroke="#3B1D5A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 12H29V24C29 25.6569 27.6569 27 26 27H6C4.34315 27 3 25.6569 3 24V12Z"
        fill="#FABFBA"
        stroke="#3B1D5A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="7" y="16" width="8" height="2.5" rx="1" fill="#3B1D5A" />
    </svg>
  );
}

/** Cute retro speech bubble badge with sliced speech bubble icon */
export function SpeechBubble({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center gap-2 rounded-2xl border-[2.5px] border-plum-900 bg-surface px-4 py-2 font-mono text-xs font-medium text-plum-900 shadow-[3px_3px_0px_#3B1D5A] sm:text-sm ${className}`}
    >
      <picture className="shrink-0">
        <source srcSet={iconChatWebp} type="image/webp" />
        <img
          src={iconChat}
          alt=""
          aria-hidden="true"
          width={24}
          height={21}
          loading="lazy"
          decoding="async"
          className="h-5 w-auto object-contain"
        />
      </picture>
      <span>{text}</span>
      {/* Speech bubble tail */}
      <span
        aria-hidden="true"
        className="absolute -bottom-[9px] left-6 h-3.5 w-3.5 rotate-45 border-b-[2.5px] border-r-[2.5px] border-plum-900 bg-surface"
      />
    </div>
  );
}

/** Ambient floating sliced sparkles on the desktop backdrop */
export function FloatingSparkles() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        className="absolute left-[4%] top-[16%] opacity-85"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -10, 0], rotate: [0, 6, 0], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <picture>
          <source srcSet={decoSparkleLargeWebp} type="image/webp" />
          <img
            src={decoSparkleLarge}
            alt=""
            width={40}
            height={42}
            loading="lazy"
            decoding="async"
            className="h-9 w-9 object-contain sm:h-11 sm:w-11"
          />
        </picture>
      </motion.div>

      <motion.div
        className="absolute right-[5%] top-[20%] opacity-85"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 12, 0], rotate: [0, -8, 0], opacity: [0.75, 1, 0.75] }
        }
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        <picture>
          <source srcSet={decoSparkleClusterWebp} type="image/webp" />
          <img
            src={decoSparkleCluster}
            alt=""
            width={46}
            height={46}
            loading="lazy"
            decoding="async"
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
          />
        </picture>
      </motion.div>

      <motion.div
        className="hidden md:block absolute left-[8%] bottom-[16%] opacity-75"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -8, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
      >
        <picture>
          <source srcSet={decoSparkleClusterWebp} type="image/webp" />
          <img
            src={decoSparkleCluster}
            alt=""
            width={42}
            height={42}
            loading="lazy"
            decoding="async"
            className="h-10 w-10 object-contain"
          />
        </picture>
      </motion.div>

      <motion.div
        className="hidden md:block absolute right-[7%] bottom-[20%] opacity-80"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 9, 0], rotate: [0, 10, 0] }
        }
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        <picture>
          <source srcSet={decoSparkleLargeWebp} type="image/webp" />
          <img
            src={decoSparkleLarge}
            alt=""
            width={42}
            height={44}
            loading="lazy"
            decoding="async"
            className="h-10 w-10 object-contain"
          />
        </picture>
      </motion.div>
    </div>
  );
}
