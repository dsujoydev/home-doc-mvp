CREATE TYPE "public"."role" AS ENUM('general', 'admin', 'superadmin', 'doctor', 'caregiver');--> statement-breakpoint
ALTER TABLE "account" ALTER COLUMN "role" SET DATA TYPE role;--> statement-breakpoint
ALTER TABLE "user" ALTER COLUMN "role" SET DATA TYPE role;