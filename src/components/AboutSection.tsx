import { User, Sparkles, FileDown } from 'lucide-react';
import { portfolioData, privacyConfig } from '../data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { iconMonitor, iconMonitorWebp } from '../assets';

/**
 * About Section:
 * 1) Friendly bio window (`about_me.txt`)
 * 2) Personal Info window (`personal_info.sys`) respecting `privacyConfig` flags
 */
export function AboutSection() {
  const { about, owner } = portfolioData;
  const { personalInfo } = owner;

  const infoRows: { label: string; value: string; visible: boolean }[] = [
    { label: 'Full Name', value: owner.name, visible: true },
    { label: 'Age', value: personalInfo.age, visible: true },
    { label: 'Birthdate', value: personalInfo.birthDate, visible: true },
    { label: 'Birthplace', value: personalInfo.birthPlace, visible: true },
    { label: 'Address', value: owner.address, visible: true },
    { label: 'Nationality', value: personalInfo.nationality, visible: true },
    {
      label: 'Religion',
      value: personalInfo.religion,
      visible: privacyConfig.showReligion,
    },
    {
      label: 'Civil Status',
      value: personalInfo.civilStatus,
      visible: privacyConfig.showCivilStatus,
    },
    {
      label: 'Phone',
      value: owner.phone,
      visible: privacyConfig.showPhone,
    },
    {
      label: 'School Email',
      value: owner.institutionalEmail,
      visible: true,
    },
    {
      label: 'Personal Email',
      value: owner.personalEmail,
      visible: true,
    },
  ];

  const visibleRows = infoRows.filter((row) => row.visible);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div id="about-heading">
        <SectionHeading
          eyebrow="C:\Users\Evelyn\About"
          title="About Me"
          subtitle="A quick introduction and personal profile card."
          icon={{ png: iconMonitor, webp: iconMonitorWebp, width: 44, height: 45 }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Bio Window */}
        <div className="min-w-0 lg:col-span-7">
          <RetroWindow title="about_me.txt" titleBarVariant="plum" className="h-full">
            <div className="flex items-center gap-2.5 text-plum-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-plum-900 bg-peach-200">
                <Sparkles className="h-4 w-4" />
              </span>
              <h3 className="font-display text-2xl font-bold">{about.headline}</h3>
            </div>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-plum-900/90 sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border-2 border-plum-900 bg-peach-100 p-3"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-plum-900/75">
                    {item.label}
                  </p>
                  <p className="mt-1 font-mono text-xs font-medium text-plum-900 sm:text-sm">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </RetroWindow>
        </div>

        {/* Personal Info Window */}
        <div className="min-w-0 lg:col-span-5">
          <RetroWindow
            title="personal_info.sys"
            titleBarVariant="lavender"
            badge="PROFILE"
            className="h-full"
            delay={0.08}
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs text-plum-900/80">
              <User className="h-4 w-4 text-coral-500" />
              <span>System Owner Record</span>
            </div>

            <dl className="divide-y-2 divide-dashed divide-plum-900/15">
              {visibleRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 font-mono text-xs font-medium text-plum-900/75">
                    {row.label}
                  </dt>
                  <dd className="break-all text-sm font-medium text-plum-900 sm:break-words sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t-2 border-dashed border-plum-900/20 pt-4">
              <a
                href={owner.cvUrl}
                download={owner.cvFileName}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-plum-900 bg-coral-400 px-4 py-2.5 font-mono text-xs font-medium text-plum-900 os-button-shadow hover:bg-coral-300 sm:text-sm"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Curriculum Vitae (PDF)</span>
              </a>
            </div>
          </RetroWindow>
        </div>
      </div>
    </section>
  );
}
