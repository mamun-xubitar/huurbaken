"use client";

import Link from "next/link";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { localePath, type Locale, copy } from "../content";

const propertyTypes = ["APARTMENT", "HOUSE", "MULTI_FAMILY", "OTHER"] as const;

export function InquiryFormFields({
  locale,
  errors,
}: {
  locale: Locale;
  errors: Record<string, string>;
}) {
  const text = copy[locale].form;
  return (
    <>
      <div aria-hidden="true" className="absolute top-auto -left-[10000px] size-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <FormField label={text.type} error={errors.propertyType} required>
        {(field) => (
          <NativeSelect
            {...field}
            name="propertyType"
            required
            options={propertyTypes.map((value, index) => ({
              value,
              label: text.types[index] ?? value,
            }))}
            placeholder={text.select}
          />
        )}
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label={text.location} error={errors.location} required>
          {(field) => (
            <Input
              {...field}
              name="location"
              autoComplete="address-level2"
              required
              maxLength={120}
            />
          )}
        </FormField>
        <FormField label={text.rent} error={errors.monthlyRent}>
          {(field) => (
            <Input
              {...field}
              name="monthlyRent"
              type="number"
              inputMode="decimal"
              min="0"
              max="1000000"
              step="0.01"
              placeholder="1,250"
            />
          )}
        </FormField>
      </div>
      <FormField label={text.name} error={errors.ownerName} required>
        {(field) => (
          <Input {...field} name="ownerName" autoComplete="name" required maxLength={100} />
        )}
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label={text.email} error={errors.email} required>
          {(field) => (
            <Input
              {...field}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          )}
        </FormField>
        <FormField label={text.phone} error={errors.phone}>
          {(field) => (
            <Input {...field} name="phone" type="tel" autoComplete="tel" maxLength={40} />
          )}
        </FormField>
      </div>
      <FormField label={text.message} error={errors.message}>
        {(field) => <Textarea {...field} name="message" rows={4} maxLength={1500} />}
      </FormField>
      <div className="grid gap-1">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground">
          <input
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>
            {text.consentStart}{" "}
            <Link
              href={localePath(locale, "privacy")}
              className="font-semibold text-primary underline underline-offset-4"
            >
              {text.privacy}
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="text-xs font-medium text-destructive">
            {errors.consent}
          </p>
        ) : null}
      </div>
    </>
  );
}
