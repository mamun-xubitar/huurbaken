import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Search, ArrowUpRight, Inbox } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { InquiryStatusBadge } from "@/modules/inquiry/components/inquiry-status";
import { requireAdmin } from "@/modules/auth/auth.guard";
import { inquiryService } from "@/modules/inquiry/inquiry.service";
import { listInquiryQuerySchema } from "@/modules/inquiry/inquiry.schema";
import { InquiryStatus } from "@/generated/prisma/enums";

export const metadata: Metadata = { title: "Property enquiries" };

async function InquiryList({ searchParams }: Pick<PageProps<"/inquiries">, "searchParams">) {
  const user = await requireAdmin();
  const params = await searchParams;
  const query = listInquiryQuerySchema.parse({ q: params.q, status: params.status });
  const inquiries = await inquiryService.list(user, query);
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-7">
      <PageHeader
        title="Property enquiries"
        description="Review owner enquiries and keep follow-up moving."
      />
      <form
        method="get"
        className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-[1fr_12rem_auto] sm:items-end"
      >
        <label className="grid gap-2 text-sm font-medium">
          Search by owner, email or location
          <Input
            name="q"
            type="search"
            defaultValue={query.q ?? ""}
            startAdornment={<Search />}
            placeholder="Search enquiries…"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Status
          <NativeSelect
            name="status"
            defaultValue={query.status ?? ""}
            options={[
              { value: "", label: "All statuses" },
              ...Object.values(InquiryStatus).map((value) => ({
                value,
                label: value.charAt(0) + value.slice(1).toLowerCase(),
              })),
            ]}
          />
        </label>
        <Button type="submit" className="w-full sm:w-auto">
          Filter
        </Button>
      </form>
      {inquiries.length ? (
        <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
          {inquiries.map((item) => (
            <li key={item.id}>
              <Link
                href={`/inquiries/${item.id}`}
                className="grid gap-3 p-4 transition-colors hover:bg-muted/60 sm:grid-cols-[1fr_auto] sm:items-center sm:px-5"
              >
                <span className="grid min-w-0 gap-1">
                  <span className="flex items-center gap-2 font-semibold">
                    {item.ownerName}
                    <ArrowUpRight aria-hidden="true" className="size-4 text-primary" />
                  </span>
                  <span className="truncate text-sm text-muted-foreground">
                    {item.location} · {item.email}
                  </span>
                </span>
                <span className="flex items-center justify-between gap-4">
                  <InquiryStatusBadge status={item.status} />
                  <time
                    dateTime={item.createdAt.toISOString()}
                    className="text-xs text-muted-foreground"
                  >
                    {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(
                      item.createdAt,
                    )}
                  </time>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Container className="grid justify-items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <Inbox aria-hidden="true" className="size-8 text-muted-foreground" />
          <h2 className="font-semibold">No enquiries found</h2>
          <p className="text-sm text-muted-foreground">New property enquiries will appear here.</p>
        </Container>
      )}
      <p className="text-xs text-muted-foreground">Showing up to 100 most recent enquiries.</p>
    </div>
  );
}

export default function InquiriesPage({ searchParams }: PageProps<"/inquiries">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <InquiryList searchParams={searchParams} />
    </Suspense>
  );
}
