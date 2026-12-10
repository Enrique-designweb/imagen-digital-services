"use client";

import { useActionState, useCallback, useState, startTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, CheckCircle } from "lucide-react";
import { submitContact } from "@/lib/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { channels, contactSection } from "@/lib/content";
import { FadeReveal } from "@/components/ui/FadeReveal";
import { MagicButton } from "@/components/ui/MagicButton";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-text placeholder:text-dim focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet transition-colors";

const labelClass = "block text-sm font-medium text-muted mb-1.5";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs text-red-400">
      {message}
    </p>
  );
}

export function Contact() {
  const [honeypotValue, setHoneypotValue] = useState("");
  const [state, dispatch, isPending] = useActionState(submitContact, null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const dispatchFormData = useCallback(
    (data: ContactInput) => {
      const fd = new FormData();
      fd.append("firstName", data.firstName);
      fd.append("lastName", data.lastName);
      fd.append("email", data.email);
      if (data.company) fd.append("company", data.company);
      fd.append("service", data.service);
      fd.append("budget", data.budget);
      fd.append("message", data.message);
      fd.append("companyWebsite", honeypotValue);
      startTransition(() => {
        dispatch(fd);
      });
    },
    [dispatch, honeypotValue]
  );

  const onSubmit = handleSubmit(dispatchFormData);

  const serverFieldError = (field: string): string | undefined => {
    if (!state || state.ok) return undefined;
    return state.fieldErrors?.[field];
  };

  const fieldHasError = (field: keyof ContactInput): boolean =>
    !!errors[field] || !!serverFieldError(field);

  const fieldErrorMsg = (field: keyof ContactInput): string | undefined =>
    errors[field]?.message ?? serverFieldError(field);

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr]">

          {/* Left column */}
          <FadeReveal direction="up">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet/10 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-l" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-l">
                  {contactSection.label}
                </span>
              </div>

              <h2 className="mb-6 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-text">
                {contactSection.h2[0]}
                <br />
                {contactSection.h2[1]}
              </h2>

              <p className="mb-10 max-w-[40rem] text-base leading-relaxed text-muted">
                {contactSection.intro}
              </p>

              <a
                href={`mailto:${channels.email}`}
                className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-6 py-4 transition-colors hover:border-violet/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet-l">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-text">Email us</p>
                  <p className="font-mono text-xs text-muted">{channels.email}</p>
                </div>
              </a>
            </div>
          </FadeReveal>

          {/* Right column — form card */}
          <FadeReveal direction="up" delay={120}>
            <div className="rounded-2xl border border-line bg-surface p-8 md:p-10">
              {state?.ok ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green/15 text-green">
                    <CheckCircle size={28} aria-hidden="true" />
                  </span>
                  <p className="text-lg font-semibold text-text">
                    {contactSection.successMessage}
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  {/* Honeypot — visually hidden, ignored by real users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypotValue}
                      onChange={(e) => setHoneypotValue(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* First name */}
                    <div>
                      <label htmlFor="firstName" className={labelClass}>
                        First name{" "}
                        <span aria-hidden="true" className="text-violet-l">*</span>
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        autoComplete="given-name"
                        className={cn(inputClass, fieldHasError("firstName") && "border-red-500")}
                        aria-required="true"
                        aria-invalid={fieldHasError("firstName")}
                        aria-describedby={fieldHasError("firstName") ? "firstName-error" : undefined}
                        {...register("firstName")}
                      />
                      <FieldError id="firstName-error" message={fieldErrorMsg("firstName")} />
                    </div>

                    {/* Last name */}
                    <div>
                      <label htmlFor="lastName" className={labelClass}>
                        Last name{" "}
                        <span aria-hidden="true" className="text-violet-l">*</span>
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        autoComplete="family-name"
                        className={cn(inputClass, fieldHasError("lastName") && "border-red-500")}
                        aria-required="true"
                        aria-invalid={fieldHasError("lastName")}
                        aria-describedby={fieldHasError("lastName") ? "lastName-error" : undefined}
                        {...register("lastName")}
                      />
                      <FieldError id="lastName-error" message={fieldErrorMsg("lastName")} />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email{" "}
                        <span aria-hidden="true" className="text-violet-l">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        className={cn(inputClass, fieldHasError("email") && "border-red-500")}
                        aria-required="true"
                        aria-invalid={fieldHasError("email")}
                        aria-describedby={fieldHasError("email") ? "email-error" : undefined}
                        {...register("email")}
                      />
                      <FieldError id="email-error" message={fieldErrorMsg("email")} />
                    </div>

                    {/* Company */}
                    <div>
                      <label htmlFor="company" className={labelClass}>
                        Company
                      </label>
                      <input
                        id="company"
                        type="text"
                        autoComplete="organization"
                        className={inputClass}
                        {...register("company")}
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label htmlFor="service" className={labelClass}>
                        Service{" "}
                        <span aria-hidden="true" className="text-violet-l">*</span>
                      </label>
                      <select
                        id="service"
                        className={cn(inputClass, fieldHasError("service") && "border-red-500")}
                        aria-required="true"
                        aria-invalid={fieldHasError("service")}
                        aria-describedby={fieldHasError("service") ? "service-error" : undefined}
                        defaultValue=""
                        {...register("service")}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {contactSection.serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <FieldError id="service-error" message={fieldErrorMsg("service")} />
                    </div>

                    {/* Budget */}
                    <div>
                      <label htmlFor="budget" className={labelClass}>
                        Budget{" "}
                        <span aria-hidden="true" className="text-violet-l">*</span>
                      </label>
                      <select
                        id="budget"
                        className={cn(inputClass, fieldHasError("budget") && "border-red-500")}
                        aria-required="true"
                        aria-invalid={fieldHasError("budget")}
                        aria-describedby={fieldHasError("budget") ? "budget-error" : undefined}
                        defaultValue=""
                        {...register("budget")}
                      >
                        <option value="" disabled>
                          Select a budget
                        </option>
                        {contactSection.budgetOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <FieldError id="budget-error" message={fieldErrorMsg("budget")} />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mt-5">
                    <label htmlFor="message" className={labelClass}>
                      Message{" "}
                      <span aria-hidden="true" className="text-violet-l">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className={cn(
                        inputClass,
                        "resize-none",
                        fieldHasError("message") && "border-red-500"
                      )}
                      aria-required="true"
                      aria-invalid={fieldHasError("message")}
                      aria-describedby={fieldHasError("message") ? "message-error" : undefined}
                      {...register("message")}
                    />
                    <FieldError id="message-error" message={fieldErrorMsg("message")} />
                  </div>

                  {/* General server error (no field errors) */}
                  {state && !state.ok && !state.fieldErrors && (
                    <p role="alert" className="mt-4 text-sm text-red-400">
                      {state.message}
                    </p>
                  )}

                  {/* Submit row */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagicButton
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={isPending}
                    >
                      {isPending
                        ? contactSection.pendingLabel
                        : contactSection.submitLabel}
                    </MagicButton>
                    <p className="text-xs text-dim">{contactSection.deliveryNote}</p>
                  </div>
                </form>
              )}
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
