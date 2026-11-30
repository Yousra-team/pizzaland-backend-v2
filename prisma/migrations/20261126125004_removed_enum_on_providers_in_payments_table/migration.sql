-- Backfill any NULLs so NOT NULL can be enforced
UPDATE "order_payments" SET "provider" = 'MONETBIL' WHERE "provider" IS NULL;

-- Make sure the column is TEXT NOT NULL
ALTER TABLE "order_payments" ALTER COLUMN "provider" SET NOT NULL;

-- Drop the orphan enum left by the earlier failed migration
DROP TYPE IF EXISTS "providers";