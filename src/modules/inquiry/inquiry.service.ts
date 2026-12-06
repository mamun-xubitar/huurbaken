import "server-only";
import { InquiryLocale, Role } from "@/generated/prisma/enums";
import type { InquiryStatus } from "@/generated/prisma/enums";
import { AppError } from "@/lib/errors";
import { createRateLimiter } from "@/lib/rate-limit";
import type { SessionUser } from "@/modules/auth/auth.types";
import { sendInquiryNotifications } from "./inquiry.email";
import { inquiryRepository } from "./inquiry.repository";
import type { ListInquiryQuery, ParsedInquiryInput } from "./inquiry.schema";

type Actor = Pick<SessionUser, "role">;
const publicLimiter = createRateLimiter({ limit: 5, windowMs: 60_000 });

function assertAdmin(actor: Actor) {
  if (actor.role !== Role.ADMIN) throw AppError.forbidden();
}

export const inquiryService = {
  async create(input: ParsedInquiryInput, clientIp: string) {
    if (input.website) return { id: "accepted" };
    if (!publicLimiter.hit(clientIp).allowed) throw AppError.tooManyRequests();
    const { consent: _consent, website: _website, monthlyRent, locale, ...fields } = input;
    const inquiry = await inquiryRepository.create({
      ...fields,
      locale: locale === "nl" ? InquiryLocale.NL : InquiryLocale.EN,
      ...(monthlyRent !== undefined ? { monthlyRent } : {}),
      consentAt: new Date(),
    });
    await sendInquiryNotifications({ ...input, id: inquiry.id, monthlyRent: inquiry.monthlyRent });
    return { id: inquiry.id };
  },

  async list(actor: Actor, query: ListInquiryQuery) {
    assertAdmin(actor);
    return inquiryRepository.list(query);
  },

  async stats(actor: Actor) {
    assertAdmin(actor);
    return inquiryRepository.stats();
  },

  async getById(actor: Actor, id: string) {
    assertAdmin(actor);
    const inquiry = await inquiryRepository.findById(id);
    if (!inquiry) throw AppError.notFound("Inquiry not found");
    return inquiry;
  },

  async updateStatus(actor: Actor, id: string, status: InquiryStatus) {
    assertAdmin(actor);
    await this.getById(actor, id);
    return inquiryRepository.updateStatus(id, status);
  },
};
