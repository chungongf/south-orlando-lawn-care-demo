"use client";

import { FormEvent, useMemo, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isEmail, isPhone, required } from "@/lib/validation";

const serviceOptions = [
  "Weekly Lawn Maintenance",
  "Precision Edging & Trimming",
  "Hedge & Shrub Trimming",
  "Mulch & Bed Design",
  "Yard Cleanup",
  "Sod & Refresh",
  "Commercial Grounds Care",
] as const;

const categories = [
  "Lawn Care",
  "Landscaping",
  "Cleanup",
  "Commercial Grounds",
] as const;

type FormState = {
  services: string[];
  category: string;
  propertyType: string;
  lotSize: string;
  frequency: string;
  neighborhood: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const initial: FormState = {
  services: [],
  category: "",
  propertyType: "",
  lotSize: "",
  frequency: "",
  neighborhood: "",
  name: "",
  phone: "",
  email: "",
  notes: "",
};

export function EstimateForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const selectedLabel = useMemo(
    () => (form.services.length ? form.services.join(", ") : "None selected"),
    [form.services],
  );

  function toggleService(service: string) {
    setForm((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.services.length === 0) nextErrors.services = "Select at least one service.";
    if (!required(form.category)) nextErrors.category = "Choose a primary category.";
    if (!required(form.propertyType)) nextErrors.propertyType = "Select a property type.";
    if (!required(form.lotSize)) nextErrors.lotSize = "Select an approximate lot size.";
    if (!required(form.frequency)) nextErrors.frequency = "Select a preferred frequency.";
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
      <ConfirmationCard title="Estimate request summary">
        <p>
          <strong>Primary category:</strong> {submitted.category}
        </p>
        <p>
          <strong>Services:</strong> {submitted.services.join(", ")}
        </p>
        <p>
          <strong>Property type:</strong> {submitted.propertyType}
        </p>
        <p>
          <strong>Approximate lot size:</strong> {submitted.lotSize}
        </p>
        <p>
          <strong>Preferred frequency:</strong> {submitted.frequency}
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
        {submitted.notes ? (
          <p>
            <strong>Notes:</strong> {submitted.notes}
          </p>
        ) : null}
      </ConfirmationCard>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-5 shadow-sm md:p-8" noValidate>
      <fieldset>
        <legend className="font-display text-lg font-bold text-turf">
          Service Type
        </legend>
        <p className="mt-1 text-sm text-muted">Select every service that applies.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((service) => (
            <label
              key={service}
              className="tap-target flex items-center gap-3 rounded-2xl border border-turf/10 bg-stone px-3 py-2 text-sm"
            >
              <input
                type="checkbox"
                checked={form.services.includes(service)}
                onChange={() => toggleService(service)}
                className="h-4 w-4 accent-emerald"
              />
              {service}
            </label>
          ))}
        </div>
        {errors.services ? <p className="mt-2 text-xs text-red-700">{errors.services}</p> : null}
        <p className="mt-2 text-xs text-muted">Selected: {selectedLabel}</p>
      </fieldset>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <SelectField
          label="Primary Category"
          value={form.category}
          error={errors.category}
          onChange={(value) => setForm((current) => ({ ...current, category: value }))}
          options={categories}
        />
        <SelectField
          label="Property Type"
          value={form.propertyType}
          error={errors.propertyType}
          onChange={(value) => setForm((current) => ({ ...current, propertyType: value }))}
          options={["Residential", "Commercial"]}
        />
        <SelectField
          label="Approximate Lot Size"
          value={form.lotSize}
          error={errors.lotSize}
          onChange={(value) => setForm((current) => ({ ...current, lotSize: value }))}
          options={[
            "Under 1/8 acre",
            "1/8 to 1/4 acre",
            "1/4 to 1/2 acre",
            "1/2 acre or larger",
            "Commercial / multi-lot",
          ]}
        />
        <SelectField
          label="Preferred Frequency"
          value={form.frequency}
          error={errors.frequency}
          onChange={(value) => setForm((current) => ({ ...current, frequency: value }))}
          options={["Weekly", "Bi-Weekly", "One-Time Cleanup"]}
        />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <TextField
          label="Neighborhood / ZIP"
          value={form.neighborhood}
          error={errors.neighborhood}
          onChange={(value) => setForm((current) => ({ ...current, neighborhood: value }))}
        />
        <TextField
          label="Name"
          value={form.name}
          error={errors.name}
          onChange={(value) => setForm((current) => ({ ...current, name: value }))}
        />
        <TextField
          label="Phone"
          value={form.phone}
          error={errors.phone}
          onChange={(value) => setForm((current) => ({ ...current, phone: value }))}
        />
        <TextField
          label="Email"
          value={form.email}
          error={errors.email}
          onChange={(value) => setForm((current) => ({ ...current, email: value }))}
        />
      </div>

      <label className="mt-4 block text-sm font-medium text-charcoal">
        Notes
        <textarea
          className="field mt-1 min-h-28"
          value={form.notes}
          onChange={(event) =>
            setForm((current) => ({ ...current, notes: event.target.value }))
          }
          placeholder="Gate access, pets, HOA notes, or problem areas"
        />
      </label>

      <p className="mt-4 text-sm text-muted">
        Frequency choices are illustrative planning options for this demonstration
        concept and should be confirmed with the business.
      </p>

      <button
        type="submit"
        className="tap-target mt-5 inline-flex items-center justify-center rounded-full bg-amber px-6 font-semibold text-white hover:bg-amber-hover"
      >
        Show Estimate Request Summary
      </button>
    </form>
  );
}

function SelectField({
  label,
  value,
  error,
  onChange,
  options,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="block text-sm font-medium text-charcoal">
      {label}
      <select
        className="field mt-1"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
    </label>
  );
}

function TextField({
  label,
  value,
  error,
  onChange,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-medium text-charcoal">
      {label}
      <input
        className="field mt-1"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
    </label>
  );
}
