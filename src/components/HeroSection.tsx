import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, FileDown, Mail, MapPin, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { MiniMusicPlayer } from './MiniMusicPlayer';
import { SparkleStar, SpeechBubble } from './PixelIcons';
import {
  mascot,
  mascot2x,
  mascotWebp,
  mascot2xWebp,
  iconFolder,
  iconFolderWebp,
  iconTrophy,
  iconTrophyWebp,
  iconMonitor,
  iconMonitorWebp,
  decoSparkleLarge,
  decoSparkleLargeWebp,
  decoSparkleCluster,
  decoSparkleClusterWebp,
} from '../assets';

/**
 * Hero Section: Retro Desktop Welcome Window + Profile Photo Frame + Mini Player.
 * Includes a subtle typing animation on the owner's name that respects reduced motion.
 */
export function HeroSection() {
  const { owner } = portfolioData;
  const fullName = owner.name;
  const [typedLength, setTypedLength] = useState(fullName.length);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedLength(fullName.length);
      return;
    }

    setTypedLength(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setTypedLength(current);
      if (current >= fullName.length) {
        window.clearInterval(interval);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [fullName]);

  const displayedName = fullName.slice(0, typedLength);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Main OS Welcome Window */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <SpeechBubble text={owner.greetingBubble} />
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-plum-900 bg-lavender-300 px-3 py-1 font-mono text-xs font-medium text-plum-900">
              <MapPin className="h-3.5 w-3.5" />
              Malitbog, Bukidnon
            </span>
          </div>

          <RetroWindow
            title="welcome_evelyn.exe"
            badge="ONLINE"
            titleBarVariant="plum"
            bodyClassName="relative p-5 sm:p-8"
          >
            {/* Floating Mascot Sticker near the Hero Headline */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }
              }
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none float-right -mt-2 ml-3 mb-2 hidden sm:block"
            >
              <picture>
                <source
                  srcSet={`${mascotWebp} 1x, ${mascot2xWebp} 2x`}
                  type="image/webp"
                />
                <img
                  src={mascot}
                  srcSet={`${mascot} 1x, ${mascot2x} 2x`}
                  alt="Smiling retro computer window mascot holding a golden sparkle"
                  width={116}
                  height={115}
                  loading="eager"
                  decoding="async"
                  className="h-24 w-24 object-contain drop-shadow-[2px_3px_0px_rgba(59,29,90,0.2)] md:h-28 md:w-28"
                />
              </picture>
            </motion.div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-lg border-2 border-plum-900 bg-peach-200 px-3 py-1 font-mono text-xs font-medium text-plum-900 sm:text-sm">
              <Terminal className="h-3.5 w-3.5" />
              <span>{owner.role}</span>
            </div>

            <h1 className="font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-plum-900 sm:text-5xl lg:text-[3.35rem]">
              <span className="sr-only">{fullName}</span>
              <span aria-hidden="true" className="inline-block transition-transform hover:skew-x-1">
                {displayedName}
                <span className="ml-1 inline-block h-[0.85em] w-2.5 animate-pulse bg-coral-500 align-middle" />
              </span>
            </h1>

            {/* Mobile mascot placement cleanly below headline on <640px */}
            <div className="mt-3 flex items-center gap-3 sm:hidden">
              <picture className="shrink-0">
                <source srcSet={mascotWebp} type="image/webp" />
                <img
                  src={mascot}
                  alt="Smiling retro computer window mascot holding a golden sparkle"
                  width={76}
                  height={75}
                  loading="eager"
                  decoding="async"
                  className="h-18 w-18 object-contain"
                />
              </picture>
              <p className="text-sm leading-relaxed text-plum-900/90">
                {owner.tagline}
              </p>
            </div>

            <p className="mt-4 hidden max-w-xl text-base leading-relaxed text-plum-900/90 sm:block sm:text-lg">
              {owner.tagline}
            </p>

            {/* Primary Calls to Action */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[2.5px] border-plum-900 bg-coral-400 px-4 py-2.5 font-mono text-xs font-medium text-plum-900 os-button-shadow hover:bg-coral-300 sm:px-5 sm:py-3 sm:text-sm"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[2.5px] border-plum-900 bg-lavender-300 px-4 py-2.5 font-mono text-xs font-medium text-plum-900 os-button-shadow hover:bg-peach-200 sm:px-5 sm:py-3 sm:text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </a>

              <a
                href={owner.cvUrl}
                download={owner.cvFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[2.5px] border-plum-900 bg-surface px-4 py-2.5 font-mono text-xs font-medium text-plum-900 os-button-shadow hover:bg-peach-100 sm:px-5 sm:py-3 sm:text-sm"
              >
                <FileDown className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Desktop Shortcut Folders using sliced icons */}
            <div className="mt-7 grid grid-cols-3 gap-1.5 border-t-2 border-dashed border-plum-900/25 pt-5 sm:mt-8 sm:gap-4">
              {[
                {
                  label: 'Projects',
                  href: '#projects',
                  sub: '5 live builds',
                  png: iconFolder,
                  webp: iconFolderWebp,
                  w: 36,
                  h: 30,
                },
                {
                  label: 'Seminars',
                  href: '#seminars',
                  sub: '6 events',
                  png: iconTrophy,
                  webp: iconTrophyWebp,
                  w: 36,
                  h: 36,
                },
                {
                  label: 'Resume Bio',
                  href: '#about',
                  sub: 'NBSC BSIT',
                  png: iconMonitor,
                  webp: iconMonitorWebp,
                  w: 34,
                  h: 35,
                },
              ].map((shortcut) => (
                <a
                  key={shortcut.label}
                  href={shortcut.href}
                  className="group flex flex-col items-center rounded-xl border-2 border-transparent p-2 text-center transition-colors hover:border-plum-900 hover:bg-peach-100"
                >
                  <picture>
                    <source srcSet={shortcut.webp} type="image/webp" />
                    <img
                      src={shortcut.png}
                      alt=""
                      aria-hidden="true"
                      width={shortcut.w}
                      height={shortcut.h}
                      loading="lazy"
                      decoding="async"
                      className="h-8 w-auto object-contain transition-transform group-hover:-translate-y-0.5"
                    />
                  </picture>
                  <span className="mt-1.5 font-mono text-xs font-medium text-plum-900">
                    {shortcut.label}
                  </span>
                  <span className="font-mono text-[10px] text-plum-900/70">
                    {shortcut.sub}
                  </span>
                </a>
              ))}
            </div>
          </RetroWindow>
        </div>

        {/* Right Column: Profile Photo Window + Mini Music Player */}
        <div className="relative min-w-0 lg:col-span-5">
          {/* Decorative floating sparkles around portrait window */}
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -7, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-3 -top-5 z-20 hidden sm:block"
          >
            <picture>
              <source srcSet={decoSparkleClusterWebp} type="image/webp" />
              <img
                src={decoSparkleCluster}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-12 w-12 object-contain"
              />
            </picture>
          </motion.div>
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0], scale: [1, 1.07, 1] }}
            transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="pointer-events-none absolute -bottom-4 -left-4 z-20 hidden sm:block"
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
                className="h-10 w-10 object-contain"
              />
            </picture>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <RetroWindow
              title="evelyn_photo.jpg"
              titleBarVariant="coral"
              bodyClassName="p-4 sm:p-5 space-y-4"
            >
              <div className="relative overflow-hidden rounded-xl border-2 border-plum-900 bg-peach-100">
                <img
                  src={owner.profilePhoto}
                  alt={owner.profilePhotoAlt}
                  width={400}
                  height={400}
                  loading="eager"
                  decoding="async"
                  className="aspect-square w-full object-cover object-top"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-plum-900 bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-plum-900 shadow-[2px_2px_0px_#3B1D5A]">
                  <SparkleStar size={14} fill="#F77870" />
                  <span>{owner.statusText}</span>
                </span>
              </div>

              <MiniMusicPlayer />
            </RetroWindow>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
