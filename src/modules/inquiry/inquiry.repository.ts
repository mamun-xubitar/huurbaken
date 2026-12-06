import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { InquiryStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import type { ListInquiryQuery } from "./inquiry.schema";

const inquirySelect = {
  id: true,
  locale: true,
  propertyType: true,
  location: true,
  monthlyRent: true,
  ownerName: true,
  email: true,
  phone: true,
  message: true,
  consentAt: true,
  status: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.PropertyInquirySelect;

function toDto<T extends { monthlyRent: Prisma.Decimal | null }>(item: T) {
  return { ...item, monthlyRent: item.monthlyRent?.toString() ?? null };
}

export const inquiryRepository = {
  async create(data: Prisma.PropertyInquiryCreateInput) {
    return toDto(await prisma.propertyInquiry.create({ data, select: inquirySelect }));
  },

  async list(query: ListInquiryQuery) {
    const where: Prisma.PropertyInquiryWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.q
        ? {
            OR: [
              { ownerName: { contains: query.q, mode: "insensitive" } },
              { email: { contains: query.q, mode: "insensitive" } },
              { location: { contains: query.q, mode: "insensitive" } },
            ],
          }
        : {}),
    };
    const items = await prisma.propertyInquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
      select: inquirySelect,
    });
    return items.map(toDto);
  },

  async findById(id: string) {
    const item = await prisma.propertyInquiry.findUnique({ where: { id }, select: inquirySelect });
    return item ? toDto(item) : null;
  },

  async updateStatus(id: string, status: InquiryStatus) {
    return toDto(
      await prisma.propertyInquiry.update({
        where: { id },
        data: { status },
        select: inquirySelect,
      }),
    );
  },

  async stats() {
    const [total, fresh, contacted, closed, recent] = await Promise.all([
      prisma.propertyInquiry.count(),
      prisma.propertyInquiry.count({ where: { status: InquiryStatus.NEW } }),
      prisma.propertyInquiry.count({ where: { status: InquiryStatus.CONTACTED } }),
      prisma.propertyInquiry.count({ where: { status: InquiryStatus.CLOSED } }),
      prisma.propertyInquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: inquirySelect,
      }),
    ]);
    return { total, fresh, contacted, closed, recent: recent.map(toDto) };
  },
};
