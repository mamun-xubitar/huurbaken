"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useServerAction } from "@/hooks/use-server-action";
import { createInquiryAction } from "@/modules/inquiry/inquiry.actions";
import type { CreateInquiryInput } from "@/modules/inquiry/inquiry.schema";
import { type Locale, copy } from "../content";
import { InquiryFormFields } from "./inquiry-form-fields";

type Fields = Omit<CreateInquiryInput, "locale" | "propertyType" | "consent"> & {
  propertyType: CreateInquiryInput["propertyType"];
  consent: boolean;
};

export function InquiryForm({ locale }: { locale: Locale }) {
  const text = copy[locale].form;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [requestError, setRequestError] = useState<"none" | "failed" | "tooMany">("none");
  const formRef = useRef<HTMLFormElement>(null);
  const { execute, isPending } = useServerAction(createInquiryAction, {
    successToast: false,
    errorToast: false,
  });

  // Move keyboard/screen-reader focus to the first problem after a failed submit.
  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequestError("none");
    const form = new FormData(event.currentTarget);
    const value = (key: string) => {
      const entry = form.get(key);
      return typeof entry === "string" ? entry : "";
    };
    const fields: Fields = {
      propertyType: value("propertyType") as CreateInquiryInput["propertyType"],
      location: value("location"),
      monthlyRent: value("monthlyRent"),
      ownerName: value("ownerName"),
      email: value("email"),
      phone: value("phone"),
      message: value("message"),
      consent: form.get("consent") === "on",
      website: value("website"),
    };
    const result = await execute({ ...fields, locale });
    if (!result) {
      setRequestError("failed");
      return;
    }
    if (result.ok) {
      if (fields.website) return;
      setErrors({});
      setSent(true);
      return;
    }
    const messages: Record<string, string> = {
      email: text.invalidEmail,
      consent: text.consentError,
      monthlyRent: text.invalidRent,
    };
    const nextErrors = Object.fromEntries(
      Object.keys(result.error.fieldErrors ?? {}).map((key) => [
        key,
        messages[key] ?? text.required,
      ]),
    );
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setRequestError(result.error.code === "TOO_MANY_REQUESTS" ? "tooMany" : "failed");
    }
  }

  if (sent) return <SuccessMessage title={text.successTitle} body={text.successBody} />;
  return (
    <form ref={formRef} onSubmit={submit} className="grid gap-5" noValidate aria-busy={isPending}>
      {requestError !== "none" ? (
        <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm text-destructive">
          {requestError === "tooMany" ? text.tooMany : text.error}
        </p>
      ) : null}
      <InquiryFormFields locale={locale} errors={errors} />
      <Button
        type="submit"
        size="lg"
        loading={isPending}
        className="mt-1 w-full rounded-full sm:w-fit"
      >
        {isPending ? text.pending : text.submit}
        <ArrowRight aria-hidden="true" />
      </Button>
      <p className="text-xs leading-5 text-muted-foreground">{text.noPressure}</p>
    </form>
  );
}

function SuccessMessage({ title, body }: { title: string; body: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="grid min-h-80 content-center justify-items-start gap-4 py-8 focus:outline-none"
    >
      <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success">
        <Check aria-hidden="true" />
      </span>
      <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
      <p className="max-w-lg leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}
