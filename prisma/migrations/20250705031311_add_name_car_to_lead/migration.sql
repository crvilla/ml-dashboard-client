/*
  Warnings:

  - Added the required column `name` to the `TradeInVehicle` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TradeInVehicle" ADD COLUMN     "name" TEXT NOT NULL;
