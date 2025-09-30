-- Custom migration to handle statusEnum update
-- This safely updates the enum by creating a new one and migrating data

-- Create new temporary enum with updated values
CREATE TYPE "statusEnum_new" AS ENUM('OPEN', 'OVERDUE', 'IN PROGRESS', 'CLOSED');

-- Update the tickets table to use the new enum
ALTER TABLE tickets ALTER COLUMN status TYPE "statusEnum_new" USING status::text::"statusEnum_new";

-- Drop the old enum
DROP TYPE "statusEnum";

-- Rename the new enum to the original name
ALTER TYPE "statusEnum_new" RENAME TO "statusEnum";
