import { Badge } from "@/components/ui/badge";
import { InquiryStatus } from "@/generated/prisma/enums";

const labels: Record<InquiryStatus, string> = {
  [InquiryStatus.NEW]: "New",
  [InquiryStatus.CONTACTED]: "Contacted",
  [InquiryStatus.CLOSED]: "Closed",
};

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  const variant =
    status === InquiryStatus.NEW
      ? "success"
      : status === InquiryStatus.CLOSED
        ? "neutral"
        : "warning";
  return <Badge variant={variant}>{labels[status]}</Badge>;
}
