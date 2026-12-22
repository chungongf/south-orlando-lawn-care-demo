"use client";

import { FormEvent, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isEmail, isPhone, required } from "@/lib/validation";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isPhone(form.phone)) nextErrors.phone = "Enter a valid phone number.";
    if (!isEmail(form.email)) nextErrors.email = "Enter a valid email.";
    if (!required(form.message)) nextErrors.message = "Tell us what you need.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(form);
    }
  }

  if (submitted) {
    return (
      <ConfirmationCard title="Inquiry captured on this page">
        <p>
          <strong>Name:</strong> {submitted.name}
        </p>
        <p>
          <strong>Phone:</strong> {submitted.phone}
        </p>
        <p>
          <strong>Email:</strong> {submitted.email}
        </p>
        <p>
          <strong>Message / service needed:</strong> {submitted.message}
        </p>
      </ConfirmationCard>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-5 shadow-sm md:p-6" noValidate>
      <h2 className="font-display text-xl font-bold text-turf">Send an inquiry</h2>
      <p className="mt-1 text-sm text-muted">
        This demonstration form stays in the browser and does not send a message.
      </p>
      <div className="mt-4 grid gap-3">
        <Field label="Name" error={errors.name}>
          <input
            className="field"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input
            className="field"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            className="field"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
        </Field>
        <Field label="Message / Service Needed" error={errors.message}>
          <textarea
            className="field min-h-28"
            value={form.message}
            onChange={(event) =>
              setForm((current) => ({ ...current, message: event.target.value }))
            }
          />
        </Field>
        <button
          type="submit"
          className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover"
        >
          Show Confirmation
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-charcoal">
      {label}
      <div className="mt-1">{children}</div>
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
    </label>
  );
}
