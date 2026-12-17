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

/** Retro pixel heart charm with plum outline */
export function PixelHeartIcon({
  className = '',
  size = 22,
  fill = '#F77870',
}: IconProps & { fill?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.4C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 15.2 12 20.5 12 20.5Z"
        fill={fill}
        stroke="#3B1D5A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Retro Y2K starry divider between portfolio sections */
export function PixelSparkleDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-1 sm:px-6"
    >
      <div className="h-[2px] flex-1 border-t-2 border-dashed border-plum-900/20" />
      <div className="flex items-center gap-2 rounded-full border-2 border-plum-900 bg-surface px-3 py-1 shadow-[2px_2px_0px_#3B1D5A]">
        <SparkleStar size={14} fill="#CDB8FF" />
        <PixelHeartIcon size={14} fill="#F77870" />
        <SparkleStar size={14} fill="#FABFBA" />
      </div>
      <div className="h-[2px] flex-1 border-t-2 border-dashed border-plum-900/20" />
    </div>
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
      <span
        aria-hidden="true"
        className="absolute -bottom-[9px] left-6 h-3.5 w-3.5 rotate-45 border-b-[2.5px] border-r-[2.5px] border-plum-900 bg-surface"
      />
    </div>
  );
}

/** Ambient floating sliced sparkles, stars, and hearts on the desktop backdrop */
export function FloatingSparkles() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left large lavender sparkle */}
      <motion.div
        className="absolute left-[3%] top-[14%] opacity-85"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -10, 0], rotate: [0, 6, 0], scale: [1, 1.07, 1] }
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
            className="h-8 w-8 object-contain sm:h-11 sm:w-11"
          />
        </picture>
      </motion.div>

      {/* Top-right sparkle cluster */}
      <motion.div
        className="absolute right-[4%] top-[18%] opacity-85"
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
            className="h-9 w-9 object-contain sm:h-12 sm:w-12"
          />
        </picture>
      </motion.div>

      {/* Mid-left twinkling coral star */}
      <motion.div
        className="hidden sm:block absolute left-[2.5%] top-[46%] opacity-80"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -9, 0], rotate: [0, 14, 0], scale: [0.95, 1.12, 0.95] }
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <SparkleStar size={26} fill="#F77870" />
      </motion.div>

      {/* Mid-right pixel heart & mini star */}
      <motion.div
        className="hidden sm:flex absolute right-[3%] top-[49%] flex-col items-center gap-2 opacity-80"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 10, 0], rotate: [-4, 4, -4] }
        }
        transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
      >
        <PixelHeartIcon size={22} fill="#F79B95" />
        <SparkleStar size={16} fill="#CDB8FF" />
      </motion.div>

      {/* Lower-left sparkle cluster */}
      <motion.div
        className="hidden md:block absolute left-[4%] bottom-[22%] opacity-75"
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

      {/* Lower-right large sparkle + mini star */}
      <motion.div
        className="hidden md:flex absolute right-[4.5%] bottom-[18%] items-end gap-1.5 opacity-80"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 9, 0], rotate: [0, 10, 0] }
        }
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        <SparkleStar size={18} fill="#FABFBA" />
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

      {/* Extra tiny accent stars for subtle Y2K sparkle depth */}
      <motion.div
        className="hidden lg:block absolute left-[12%] top-[72%] opacity-70"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [0.9, 1.15, 0.9], opacity: [0.55, 0.9, 0.55] }
        }
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <SparkleStar size={18} fill="#CDB8FF" />
      </motion.div>

      <motion.div
        className="hidden lg:block absolute right-[12%] top-[76%] opacity-70"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.18, 1], opacity: [0.6, 0.95, 0.6] }
        }
        transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
      >
        <SparkleStar size={18} fill="#F77870" />
      </motion.div>
    </div>
  );
}
