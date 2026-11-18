-- Add per-connection ExternalId support for secure cross-account role assumption.
-- Existing connections remain valid and will receive an ExternalId on reconnect.
ALTER TABLE "AWSConnection" ADD COLUMN "externalId" TEXT;
