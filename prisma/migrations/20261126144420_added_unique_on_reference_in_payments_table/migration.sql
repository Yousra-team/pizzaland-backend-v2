/*
  Warnings:

  - A unique constraint covering the columns `[reference]` on the table `order_payments` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "order_payments_reference_key" ON "order_payments"("reference");
