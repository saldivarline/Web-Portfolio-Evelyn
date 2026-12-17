import { useState, type FormEvent } from 'react';
import {
  Send,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { portfolioData, privacyConfig } from '../data/portfolio';
import {
  isFirebaseConfigured,
  submitContactMessage,
  buildMailtoUrl,
} from '../lib/firebase';
import { RetroWindow } from './RetroWindow';
import { SectionHeading } from './SectionHeading';
import { iconMail, iconMailWebp } from '../assets';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Contact Section:
 * - Left: Validated Contact Form backed by Firebase Firestore (`contact_messages`)
 *   with automatic `mailto:` fallback when `VITE_FIREBASE_*` keys are missing.
 * - Right: Contact details & editable social link placeholders.
 */
export function ContactSection() {
  const { owner, socialLinks } = portfolioData;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>(
    'idle'
  );
  const [statusNote, setStatusNote] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Graceful fallback to mailto if Firebase env vars are missing
    if (!isFirebaseConfigured) {
      const mailtoHref = buildMailtoUrl(owner.personalEmail, {
        name,
        email,
        message,
      });
      setStatus('fallback');
      setStatusNote(
        'Firebase keys are not configured yet — opening your email client instead.'
      );
      window.location.href = mailtoHref;
      return;
    }

    setStatus('submitting');
    setStatusNote('');

    try {
      await submitContactMessage({ name, email, message });
      setStatus('success');
      setStatusNote('Message sent! Thank you for reaching out — I will reply soon.');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusNote(
        'Could not send via Firestore right now. You can use the direct email button below.'
      );
    }
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const directMailtoHref = buildMailtoUrl(owner.personalEmail, {
    name,
    email,
    message,
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div id="contact-heading">
        <SectionHeading
          eyebrow="C:\Users\Evelyn\Contact"
          title="Get In Touch"
          subtitle="Have a project idea, collaboration, or question? Send me a message."
          icon={{ png: iconMail, webp: iconMailWebp, width: 46, height: 33 }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Contact Form Window */}
        <div className="lg:col-span-7">
          <RetroWindow
            title="send_message.exe"
            titleBarVariant="plum"
            badge={isFirebaseConfigured ? 'FIRESTORE' : 'MAILTO MODE'}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {!isFirebaseConfigured && (
                <div className="rounded-xl border-2 border-plum-900 bg-lavender-100 px-3.5 py-2.5 font-mono text-xs text-plum-900">
                  Firebase env vars are optional — submitting opens a pre-filled email to{' '}
                  <span className="font-semibold">{owner.personalEmail}</span>.
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-medium text-plum-900 sm:text-sm"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Juan Dela Cruz"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-xl border-2 border-plum-900 bg-peach-100/60 px-3.5 py-2.5 text-sm text-plum-900 placeholder:text-plum-900/50 focus:bg-surface"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 font-mono text-xs text-coral-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-medium text-plum-900 sm:text-sm"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-xl border-2 border-plum-900 bg-peach-100/60 px-3.5 py-2.5 text-sm text-plum-900 placeholder:text-plum-900/50 focus:bg-surface"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 font-mono text-xs text-coral-500">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-plum-900 sm:text-sm"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border-2 border-plum-900 bg-peach-100/60 px-3.5 py-2.5 text-sm text-plum-900 placeholder:text-plum-900/50 focus:bg-surface"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 font-mono text-xs text-coral-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submission Feedback */}
              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border-2 border-plum-900 bg-lavender-300 p-3 text-sm font-medium text-plum-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusNote}</span>
                </div>
              )}

              {(status === 'error' || status === 'fallback') && (
                <div
                  role="status"
                  className="flex flex-col gap-2 rounded-xl border-2 border-plum-900 bg-peach-200 p-3 text-sm text-plum-900"
                >
                  <div className="flex items-start gap-2 font-medium">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{statusNote}</span>
                  </div>
                  <a
                    href={directMailtoHref}
                    className="inline-flex w-fit items-center gap-1.5 rounded-lg border-2 border-plum-900 bg-surface px-3 py-1 font-mono text-xs font-medium text-plum-900 hover:bg-peach-100"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Email Client
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-plum-900 bg-coral-400 px-5 py-2.5 font-mono text-sm font-medium text-plum-900 os-button-shadow hover:bg-coral-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === 'submitting'
                      ? 'Sending...'
                      : isFirebaseConfigured
                        ? 'Send Message'
                        : 'Send via Email App'}
                  </span>
                </button>

                <a
                  href={directMailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-plum-900 bg-surface px-4 py-2.5 font-mono text-xs font-medium text-plum-900 hover:bg-peach-100 sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Direct Email</span>
                </a>
              </div>
            </form>
          </RetroWindow>
        </div>

        {/* Contact Details & Social Placeholders */}
        <div className="lg:col-span-5">
          <RetroWindow
            title="contact_card.vcf"
            titleBarVariant="coral"
            className="h-full"
            delay={0.08}
          >
            <div className="space-y-4">
              <div className="rounded-xl border-2 border-plum-900 bg-peach-100/75 p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-plum-900/75">
                  Address
                </p>
                <p className="mt-1 flex items-start gap-2 text-sm font-medium text-plum-900">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
                  <span>{owner.address}</span>
                </p>
              </div>

              {privacyConfig.showPhone && (
                <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-plum-900 bg-peach-100/75 p-3.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-plum-900/75">
                      Phone
                    </p>
                    <a
                      href={`tel:${owner.phone}`}
                      className="mt-1 flex items-center gap-2 text-sm font-medium text-plum-900 hover:underline"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-coral-500" />
                      <span>{owner.phone}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', owner.phone)}
                    aria-label="Copy phone number"
                    className="rounded-lg border-2 border-plum-900 bg-surface p-2 text-plum-900 hover:bg-peach-200"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}

              {[
                { label: 'Institutional Email', value: owner.institutionalEmail },
                { label: 'Personal Email', value: owner.personalEmail },
              ].map((entry) => (
                <div
                  key={entry.label}
                  className="flex items-center justify-between gap-2 rounded-xl border-2 border-plum-900 bg-peach-100/75 p-3.5"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-plum-900/75">
                      {entry.label}
                    </p>
                    <a
                      href={`mailto:${entry.value}`}
                      className="mt-1 flex items-center gap-2 truncate text-sm font-medium text-plum-900 hover:underline"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-coral-500" />
                      <span className="truncate">{entry.value}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(entry.label, entry.value)}
                    aria-label={`Copy ${entry.label}`}
                    className="shrink-0 rounded-lg border-2 border-plum-900 bg-surface p-2 text-plum-900 hover:bg-peach-200"
                  >
                    {copiedField === entry.label ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ))}

              {/* Editable Social Link Placeholders */}
              <div className="border-t-2 border-dashed border-plum-900/20 pt-3">
                <p className="mb-2.5 font-mono text-xs font-medium text-plum-900/80">
                  Social Links
                </p>
                <div className="space-y-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border-2 border-plum-900 bg-surface px-3.5 py-2 text-xs font-medium text-plum-900 transition-colors hover:bg-lavender-100"
                    >
                      <div>
                        <span className="font-mono font-semibold">{social.label}: </span>
                        <span className="text-plum-900/80">{social.handle}</span>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </RetroWindow>
        </div>
      </div>
    </section>
  );
}
