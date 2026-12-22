"use client";

import { FormEvent, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isEmail, isPhone, required } from "@/lib/validation";

const services = [
  "Weekly Lawn Maintenance",
  "Landscaping & Mulch",
  "Hedge & Shrub Trimming",
  "Yard Cleanup",
  "Sod & Refresh",
] as const;

type FormState = {
  service: string;
  propertyType: string;
  neighborhood: string;
  name: string;
  phone: string;
  email: string;
};

const initial: FormState = {
  service: "",
  propertyType: "",
  neighborhood: "",
  name: "",
  phone: "",
  email: "",
};

export function HeroEstimateForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!required(form.service)) nextErrors.service = "Select a service.";
    if (!required(form.propertyType)) nextErrors.propertyType = "Select a property type.";
    if (!required(form.neighborhood)) nextErrors.neighborhood = "Enter a neighborhood or ZIP.";
    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isPhone(form.phone)) nextErrors.phone = "Enter a valid phone number.";
    if (!isEmail(form.email)) nextErrors.email = "Enter a valid email.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(form);
    }
  }

  if (submitted) {
    return (
      <ConfirmationCard title="Estimate request captured on this page">
        <p>
          <strong>Service:</strong> {submitted.service}
        </p>
        <p>
          <strong>Property:</strong> {submitted.propertyType}
        </p>
        <p>
          <strong>Neighborhood / ZIP:</strong> {submitted.neighborhood}
        </p>
        <p>
          <strong>Name:</strong> {submitted.name}
        </p>
        <p>
          <strong>Phone:</strong> {submitted.phone}
        </p>
        <p>
          <strong>Email:</strong> {submitted.email}
        </p>
      </ConfirmationCard>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-white/40 bg-white p-5 shadow-xl md:p-6"
      noValidate
    >
      <h2 className="font-display text-xl font-bold text-turf">
        Request a Free Lawn Estimate
      </h2>
      <p className="mt-1 text-sm text-muted">
        Client-side demonstration form. Nothing is submitted to a server.
      </p>
      <div className="mt-4 grid gap-3">
        <Field label="Service Needed" error={errors.service}>
          <select
            className="field"
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Property Type" error={errors.propertyType}>
          <select
            className="field"
            value={form.propertyType}
            onChange={(event) => update("propertyType", event.target.value)}
          >
            <option value="">Residential or commercial</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
          </select>
        </Field>
        <Field label="Neighborhood / ZIP" error={errors.neighborhood}>
          <input
            className="field"
            value={form.neighborhood}
            onChange={(event) => update("neighborhood", event.target.value)}
            placeholder="Hunter's Creek, 32837"
          />
        </Field>
        <Field label="Name" error={errors.name}>
          <input
            className="field"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Phone" error={errors.phone}>
            <input
              className="field"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              autoComplete="tel"
              inputMode="tel"
            />
          </Field>
          <Field label="Email" error={errors.email}>
            <input
              className="field"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              autoComplete="email"
              inputMode="email"
            />
          </Field>
        </div>
        <button
          type="submit"
          className="tap-target mt-1 inline-flex items-center justify-center rounded-full bg-amber px-5 font-semibold text-white hover:bg-amber-hover"
        >
          Request Free Estimate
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
