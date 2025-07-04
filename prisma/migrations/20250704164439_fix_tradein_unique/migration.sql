-- CreateTable
CREATE TABLE "Lead" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "phone" TEXT NOT NULL,
    "documentNumber" TEXT,
    "searchTerm" TEXT,
    "leadType" TEXT,
    "requiresFinancing" BOOLEAN NOT NULL DEFAULT false,
    "willingToQualify" BOOLEAN NOT NULL DEFAULT false,
    "hasTradeInVehicle" BOOLEAN NOT NULL DEFAULT false,
    "tradeInVehicleId" INTEGER,
    "businessId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TradeInVehicle" (
    "id" SERIAL NOT NULL,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "chassis" TEXT NOT NULL,
    "photos" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TradeInVehicle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Business" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Business_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Lead_tradeInVehicleId_key" ON "Lead"("tradeInVehicleId");

-- CreateIndex
CREATE UNIQUE INDEX "Business_token_key" ON "Business"("token");

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_tradeInVehicleId_fkey" FOREIGN KEY ("tradeInVehicleId") REFERENCES "TradeInVehicle"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "Business"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
