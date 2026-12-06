import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { InquiryStatusBadge } from "@/modules/inquiry/components/inquiry-status";
import { InquiryStatusForm } from "@/modules/inquiry/components/inquiry-status-form";
import { requireAdmin } from "@/modules/auth/auth.guard";
import { inquiryService } from "@/modules/inquiry/inquiry.service";

export const metadata: Metadata = { title: "Property enquiry" };

async function InquiryDetails({ params }: Pick<PageProps<"/inquiries/[id]">, "params">) {
  const user = await requireAdmin();
  const { id } = await params;
  const item = await inquiryService.getById(user, id);
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-7">
      <Link href="/inquiries" className={buttonVariants({ variant: "ghost", className: "w-fit" })}>
        <ArrowLeft aria-hidden="true" />
        All enquiries
      </Link>
      <PageHeader
        title={item.ownerName}
        description={`Received ${new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short" }).format(item.createdAt)} · ${item.locale}`}
      />
      <div className="grid gap-8 rounded-xl border border-border bg-surface p-5 sm:grid-cols-[1fr_16rem] sm:p-7">
        <div className="grid content-start gap-7">
          <div className="grid gap-4">
            <h2 className="font-semibold">Property details</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Property type</dt>
                <dd className="mt-1 font-medium">
                  {item.propertyType.replaceAll("_", " ").toLowerCase()}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Location</dt>
                <dd className="mt-1 flex items-center gap-1.5 font-medium">
                  <MapPin aria-hidden="true" className="size-4 text-primary" />
                  {item.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Monthly rent</dt>
                <dd className="mt-1 font-medium">
                  {item.monthlyRent ? `€${item.monthlyRent}` : "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Privacy consent</dt>
                <dd className="mt-1 font-medium">
                  Recorded · {item.consentAt.toLocaleDateString("en-GB")}
                </dd>
              </div>
            </dl>
          </div>
          <div className="grid gap-4 border-t border-border pt-6">
            <h2 className="font-semibold">Owner contact</h2>
            <p className="flex items-center gap-2 text-sm">
              <Mail aria-hidden="true" className="size-4 text-primary" />
              <a className="underline underline-offset-4" href={`mailto:${item.email}`}>
                {item.email}
              </a>
            </p>
            {item.phone ? (
              <p className="flex items-center gap-2 text-sm">
                <Phone aria-hidden="true" className="size-4 text-primary" />
                <a className="underline underline-offset-4" href={`tel:${item.phone}`}>
                  {item.phone}
                </a>
              </p>
            ) : null}
            <div>
              <h3 className="mb-2 text-xs font-medium text-muted-foreground">Additional note</h3>
              <p className="text-sm leading-6 whitespace-pre-wrap">
                {item.message ?? "No additional note."}
              </p>
            </div>
          </div>
        </div>
        <aside className="grid content-start gap-5 border-t border-border pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <div>
            <p className="mb-2 text-xs text-muted-foreground">Current status</p>
            <InquiryStatusBadge status={item.status} />
          </div>
          <InquiryStatusForm id={item.id} initialStatus={item.status} />
        </aside>
      </div>
    </div>
  );
}

export default function InquiryPage({ params }: PageProps<"/inquiries/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <InquiryDetails params={params} />
    </Suspense>
  );
}
