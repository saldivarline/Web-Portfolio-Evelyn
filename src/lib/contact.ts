export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}

/**
 * Generates a pre-filled `mailto:` URL so visitors can send inquiries
 * directly through their email app without any backend dependencies.
 */
export function buildMailtoUrl(
  recipientEmail: string,
  payload: Partial<ContactSubmission>
): string {
  const senderName = payload.name?.trim() || 'Portfolio Visitor';
  const senderEmail = payload.email?.trim();
  const bodyLines = [
    payload.message?.trim() || 'Hello Evelyn, I visited your portfolio!',
    '',
    '---',
    `From: ${senderName}`,
    ...(senderEmail ? [`Reply-To: ${senderEmail}`] : []),
  ];

  const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
