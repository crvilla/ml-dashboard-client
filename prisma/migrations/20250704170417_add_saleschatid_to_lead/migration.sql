/*
  Warnings:

  - A unique constraint covering the columns `[salesChatId]` on the table `Lead` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `salesChatId` to the `Lead` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "productInterestSummary" TEXT,
ADD COLUMN     "salesChatId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Lead_salesChatId_key" ON "Lead"("salesChatId");
