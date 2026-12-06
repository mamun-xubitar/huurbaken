"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { createAction } from "@/lib/safe-action";
import { inquiryService } from "./inquiry.service";
import { createInquirySchema, updateInquiryStatusSchema } from "./inquiry.schema";

export const createInquiryAction = createAction({
  access: "public",
  schema: createInquirySchema,
  handler: async (input) => {
    const requestHeaders = await headers();
    const clientIp = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    return inquiryService.create(input, clientIp);
  },
});

export const updateInquiryStatusAction = createAction({
  access: "admin",
  schema: updateInquiryStatusSchema,
  successMessage: "Inquiry updated",
  handler: async ({ id, status }, { user }) => {
    const inquiry = await inquiryService.updateStatus(user, id, status);
    revalidatePath("/inquiries");
    revalidatePath(`/inquiries/${id}`);
    revalidatePath("/dashboard");
    return { status: inquiry.status };
  },
});
