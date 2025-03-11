ALTER TABLE "doctor_profiles" RENAME COLUMN "profile_image" TO "certificate_image";--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "image" text;