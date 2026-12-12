import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, LoaderCircle, Mail, MailOpen, Send } from "lucide-react";
import { Button, ButtonLink } from "@/components/Button";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { contactConfig, profile } from "@/data/profile";
import type { ContactFormErrors, ContactFormValues, IconComponent, SubmitStatus } from "@/types";
import { buildMailto, displayEmail, githubUrl, hasEmail, hasGithub, hasLinkedin, mailtoUrl, linkedinUrl } from "@/utils/links";
import { LIMITS, validateContactForm } from "@/utils/validation";
import { cn } from "@/utils/cn";

const emptyForm: ContactFormValues = { name: "", email: "", subject: "", message: "" };

interface ContactRowProps {
  icon: IconComponent;
  label: string;
  value: string;
  href?: string;
  placeholder: boolean;
  external?: boolean;
}

function ContactRow({ icon: Icon, label, value, href, placeholder, external }: ContactRowProps) {
  const content = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-muted transition-colors group-hover:border-accent-blue/40 group-hover:text-accent-blue">
        <Icon className="size-[18px]" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[11px] uppercase tracking-widest text-subtle">{label}</span>
        <span className={cn("block truncate text-[15px]", placeholder ? "italic text-subtle" : "text-fg")}>
          {value}
          {placeholder && <span className="not-italic"> · placeholder</span>}
        </span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
    </>
  );

  const cls = "group flex items-center gap-4 rounded-2xl border border-transparent p-2 -m-2 transition-colors hover:bg-fg/[0.03]";
  return href ? (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {content}
    </a>
  ) : (
    <div className={cn(cls, "cursor-default")}>{content}</div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => React.ReactNode;
  counter?: string;
}

function Field({ id, label, error, children, counter }: FieldProps) {
  const errId = `${id}-error`;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
        </label>
        {counter && <span className="font-mono text-[11px] text-subtle">{counter}</span>}
      </div>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errId : undefined,
        className: cn(
          "w-full rounded-xl border bg-bg/60 px-4 py-3 text-[15px] text-fg placeholder:text-subtle/70 transition-colors focus:outline-none focus:ring-2",
          error
            ? "border-danger/60 focus:ring-danger/30"
            : "border-line hover:border-line-strong focus:border-accent-blue/60 focus:ring-accent-blue/25",
        ),
      })}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 overflow-hidden text-sm text-danger"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const uid = useId();
  const [values, setValues] = useState<ContactFormValues>(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const update =
    (key: keyof ContactFormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [key]: e.target.value };
      setValues(next);
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validateContactForm(next)[key] }));
      if (status !== "idle" && status !== "submitting") setStatus("idle");
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContactForm(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      const first = (Object.keys(found) as (keyof ContactFormValues)[])[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // Be honest: without a configured endpoint nothing can actually be delivered.
    if (!contactConfig.formEndpoint) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    setServerError(null);
    try {
      const res = await fetch(contactConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus("success");
      setValues(emptyForm);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Network error");
      setStatus("error");
    }
  };

  const fallbackMailto = hasEmail
    ? buildMailto(
        profile.email.trim(),
        values.subject.trim() || `Message from ${values.name.trim() || "your portfolio"}`,
        `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
      )
    : undefined;

  const submitting = status === "submitting";

  return (
    <Section id="contact" labelledBy="contact-title" className="pb-20 sm:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full overflow-hidden">
        <div className="absolute left-1/2 top-1/3 size-[640px] -translate-x-1/2 rounded-full bg-accent-violet/10 blur-[140px]" />
      </div>

      <SectionHeading
        id="contact-title"
        index="07"
        eyebrow="Contact"
        title="Let's Build Something Together."
        description="Have an opportunity, a project idea, or just want to say hi? I'd love to hear from you."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="space-y-7">
            <ContactRow
              icon={Mail}
              label="Email"
              value={displayEmail}
              href={mailtoUrl}
              placeholder={!hasEmail}
            />
            <ContactRow
              icon={LinkedinIcon}
              label="LinkedIn"
              value={hasLinkedin ? linkedinUrl.replace(/^https?:\/\/(www\.)?/, "") : "linkedin.com/in/your-profile"}
              href={linkedinUrl}
              placeholder={!hasLinkedin}
              external
            />
            <ContactRow
              icon={GithubIcon}
              label="GitHub"
              value={hasGithub ? `github.com/${profile.githubUsername}` : "github.com/your-username"}
              href={githubUrl}
              placeholder={!hasGithub}
              external
            />
            <p className="max-w-sm border-t border-line pt-6 text-sm leading-relaxed text-muted">
              I&apos;m open to internships, junior roles, collaborations and learning-focused projects.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={`${uid}-name`} label="Name" error={errors.name}>
                {(p) => (
                  <input {...p} type="text" name="name" autoComplete="name" placeholder="Your name" maxLength={LIMITS.name + 20} value={values.name} onChange={update("name")} />
                )}
              </Field>
              <Field id={`${uid}-email`} label="Email" error={errors.email}>
                {(p) => (
                  <input {...p} type="email" name="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={update("email")} />
                )}
              </Field>
            </div>
            <div className="mt-5">
              <Field id={`${uid}-subject`} label="Subject" error={errors.subject}>
                {(p) => (
                  <input {...p} type="text" name="subject" placeholder="What's this about?" maxLength={LIMITS.subject + 20} value={values.subject} onChange={update("subject")} />
                )}
              </Field>
            </div>
            <div className="mt-5">
              <Field
                id={`${uid}-message`}
                label="Message"
                error={errors.message}
                counter={`${values.message.length}/${LIMITS.message}`}
              >
                {(p) => (
                  <textarea {...p} name="message" rows={5} placeholder="Tell me a little about your idea or opportunity…" value={values.message} onChange={update("message")} className={cn(p.className, "resize-y")} />
                )}
              </Field>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                variant="brand"
                size="lg"
                disabled={submitting}
                aria-busy={submitting}
                icon={
                  submitting ? (
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )
                }
              >
                {submitting ? "Sending…" : "Send Message"}
              </Button>
              {!contactConfig.formEndpoint && (
                <p className="text-xs text-subtle">Form delivery isn&apos;t connected yet.</p>
              )}
            </div>

            <div aria-live="polite" className="mt-5 empty:hidden">
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 p-4 text-sm text-fg"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Message sent.</p>
                    <p className="mt-1 text-muted">Thanks for reaching out — I&apos;ll get back to you soon.</p>
                  </div>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-fg"
                >
                  <AlertCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Your message couldn&apos;t be sent.</p>
                    <p className="mt-1 text-muted">
                      {serverError ? `${serverError}. ` : ""}Please try again{hasEmail ? " or email me directly." : " in a moment."}
                    </p>
                  </div>
                </motion.div>
              )}

              {status === "unconfigured" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-warn/30 bg-warn/10 p-4 text-sm text-fg"
                >
                  <AlertCircle className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Nothing was sent.</p>
                    <p className="mt-1 text-muted">
                      This form isn&apos;t connected to an email service yet, so your message wasn&apos;t delivered.
                      {hasEmail
                        ? " You can send it from your own email app instead:"
                        : " Add an email address in src/data/profile.ts to enable the email fallback."}
                    </p>
                    {fallbackMailto && (
                      <ButtonLink
                        href={fallbackMailto}
                        size="sm"
                        variant="secondary"
                        className="mt-3"
                        icon={<MailOpen className="size-4" aria-hidden="true" />}
                      >
                        Open in email app
                      </ButtonLink>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
