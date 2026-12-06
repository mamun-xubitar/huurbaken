"use client";

import { useState, type SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { useServerAction } from "@/hooks/use-server-action";
import { InquiryStatus } from "@/generated/prisma/enums";
import { updateInquiryStatusAction } from "../inquiry.actions";

const options = [
  { value: InquiryStatus.NEW, label: "New" },
  { value: InquiryStatus.CONTACTED, label: "Contacted" },
  { value: InquiryStatus.CLOSED, label: "Closed" },
];

export function InquiryStatusForm({
  id,
  initialStatus,
}: {
  id: string;
  initialStatus: InquiryStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<InquiryStatus>(initialStatus);
  const [error, setError] = useState(false);
  const { execute, isPending } = useServerAction(updateInquiryStatusAction, {
    successToast: false,
    errorToast: false,
  });

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(false);
    const result = await execute({ id, status });
    if (result?.ok) router.refresh();
    else setError(true);
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:max-w-xs">
      <label htmlFor="inquiry-status" className="text-sm font-medium">
        Update status
      </label>
      <NativeSelect
        id="inquiry-status"
        value={status}
        onChange={(event) => {
          setStatus(event.target.value as InquiryStatus);
        }}
        options={options}
      />
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          Could not update the inquiry. Please try again.
        </p>
      ) : null}
      <Button type="submit" loading={isPending} className="w-fit">
        Save status
      </Button>
    </form>
  );
}
