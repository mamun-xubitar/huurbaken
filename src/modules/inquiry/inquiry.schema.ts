import { z } from "@/lib/zod";

export const inquiryLocaleSchema = z.enum(["en", "nl"]);
export const inquiryPropertyTypeSchema = z.enum(["APARTMENT", "HOUSE", "MULTI_FAMILY", "OTHER"]);
export const inquiryStatusSchema = z.enum(["NEW", "CONTACTED", "CLOSED"]);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value === "" ? undefined : value));

export const createInquirySchema = z.object({
  locale: inquiryLocaleSchema,
  propertyType: inquiryPropertyTypeSchema,
  location: z.string().trim().min(2).max(120),
  monthlyRent: z
    .string()
    .trim()
    .max(20)
    .optional()
    .transform((value) => (value ? Number(value) : undefined))
    .pipe(z.number().min(0).max(1_000_000).optional()),
  ownerName: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  phone: optionalText(40),
  message: optionalText(1500),
  consent: z.boolean().refine((accepted) => accepted, "Consent is required"),
  website: z.string().max(200).optional(),
});

export type CreateInquiryInput = z.input<typeof createInquirySchema>;
export type ParsedInquiryInput = z.output<typeof createInquirySchema>;

export const updateInquiryStatusSchema = z.object({
  id: z.string().regex(/^[a-z0-9]{20,32}$/),
  status: inquiryStatusSchema,
});

export const listInquiryQuerySchema = z.object({
  q: z.string().trim().max(100).optional().catch(undefined),
  status: inquiryStatusSchema.optional().catch(undefined),
});
export type ListInquiryQuery = z.output<typeof listInquiryQuerySchema>;
