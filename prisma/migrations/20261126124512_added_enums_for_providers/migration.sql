/*
  Warnings:

  - Changed the type of `provider` on the `order_payments` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "providers" AS ENUM ('MONETBIL', 'PAWAPAY');

-- AlterTable
ALTER TABLE "order_payments" DROP COLUMN "provider",
ADD COLUMN     "provider" "providers" NOT NULL;
