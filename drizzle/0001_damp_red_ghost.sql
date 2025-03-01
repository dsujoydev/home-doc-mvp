CREATE TABLE "doctor_availability" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doctor_id" uuid NOT NULL,
	"day_of_week" text NOT NULL,
	"start_time" text NOT NULL,
	"end_time" text NOT NULL,
	"is_available" boolean DEFAULT true,
	"max_appointments" integer DEFAULT 10,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "doctor_qualifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doctor_id" uuid NOT NULL,
	"degree" text NOT NULL,
	"institution" text NOT NULL,
	"year" integer,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "subspecialization" text;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "gender" text;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "department" text;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "consultation_fee" integer DEFAULT 0;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "home_visit_fee" integer;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "online_consultation_fee" integer;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "offers_home_visits" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "offers_online_consultation" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "education" text;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "about" text;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "average_rating" numeric DEFAULT '0';--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "total_ratings" integer DEFAULT 0;--> statement-breakpoint
ALTER TABLE "doctor_profiles" ADD COLUMN "profile_image" text;--> statement-breakpoint
ALTER TABLE "doctor_availability" ADD CONSTRAINT "doctor_availability_doctor_id_doctor_profiles_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctor_profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "doctor_qualifications" ADD CONSTRAINT "doctor_qualifications_doctor_id_doctor_profiles_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctor_profiles"("id") ON DELETE cascade ON UPDATE no action;