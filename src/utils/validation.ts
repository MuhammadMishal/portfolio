import type { ContactFormErrors, ContactFormValues } from "@/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 80, subject: 120, message: 2000, minMessage: 10 } as const;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please tell me your name.";
  else if (name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!email) errors.email = "An email address is required so I can reply.";
  else if (!EMAIL_RE.test(email)) errors.email = "That doesn't look like a valid email address.";

  if (!subject) errors.subject = "Add a short subject.";
  else if (subject.length > LIMITS.subject)
    errors.subject = `Keep the subject under ${LIMITS.subject} characters.`;

  if (!message) errors.message = "Write a message before sending.";
  else if (message.length < LIMITS.minMessage)
    errors.message = `Your message is a bit short — at least ${LIMITS.minMessage} characters, please.`;
  else if (message.length > LIMITS.message)
    errors.message = `Please keep the message under ${LIMITS.message} characters.`;

  return errors;
}
