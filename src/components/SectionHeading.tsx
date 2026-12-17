import { SparkleStar } from './PixelIcons';

export interface SectionIconAsset {
  png: string;
  webp?: string;
  width: number;
  height: number;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  icon?: SectionIconAsset;
}

/** Consistent Retro OS Section Header with sliced pixel icon + sparkle emblem */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  icon,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-plum-900 bg-lavender-300 px-3 py-1 font-mono text-xs font-medium text-plum-900 shadow-[2px_2px_0px_#3B1D5A]">
          <SparkleStar size={14} fill="#F77870" />
          <span>{eyebrow}</span>
        </div>
        <SparkleStar size={16} fill="#FABFBA" className="hidden sm:inline-block" />
      </div>
      <div className="flex items-center gap-3">
        {icon && (
          <picture className="shrink-0">
            {icon.webp && <source srcSet={icon.webp} type="image/webp" />}
            <img
              src={icon.png}
              alt=""
              aria-hidden="true"
              width={icon.width}
              height={icon.height}
              loading="lazy"
              decoding="async"
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
          </picture>
        )}
        <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-2xl text-sm text-plum-900/85 sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
