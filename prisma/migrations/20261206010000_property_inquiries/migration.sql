CREATE TYPE "InquiryLocale" AS ENUM ('EN', 'NL');
CREATE TYPE "InquiryPropertyType" AS ENUM ('APARTMENT', 'HOUSE', 'MULTI_FAMILY', 'OTHER');
CREATE TYPE "InquiryStatus" AS ENUM ('NEW', 'CONTACTED', 'CLOSED');

CREATE TABLE "PropertyInquiry" (
    "id" TEXT NOT NULL,
    "locale" "InquiryLocale" NOT NULL,
    "propertyType" "InquiryPropertyType" NOT NULL,
    "location" TEXT NOT NULL,
    "monthlyRent" DECIMAL(12,2),
    "ownerName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "status" "InquiryStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "PropertyInquiry_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "PropertyInquiry_status_createdAt_idx" ON "PropertyInquiry"("status", "createdAt");
CREATE INDEX "PropertyInquiry_createdAt_idx" ON "PropertyInquiry"("createdAt");
CREATE INDEX "PropertyInquiry_email_idx" ON "PropertyInquiry"("email");
