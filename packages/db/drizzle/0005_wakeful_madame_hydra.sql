CREATE TYPE "public"."priority" AS ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT');--> statement-breakpoint
CREATE TYPE "public"."status" AS ENUM('OPEN', 'IN PROGRESS', 'CLOSED', 'ON HOLD', 'OVERDUE');--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"role" text NOT NULL,
	"organization_id" serial NOT NULL,
	"account_status" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "tickets" ALTER COLUMN "status" SET DEFAULT 'OPEN'::"public"."status";--> statement-breakpoint
ALTER TABLE "tickets" ALTER COLUMN "status" SET DATA TYPE "public"."status" USING "status"::"public"."status";--> statement-breakpoint
ALTER TABLE "tickets" ALTER COLUMN "priority" SET DATA TYPE "public"."priority" USING "priority"::"public"."priority";--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "ticket_no" text;--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "assigned_to" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "organization_id" serial NOT NULL;--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "category" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "content" text DEFAULT 'false' NOT NULL;--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "assigned_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "tickets" ADD COLUMN "is_deleted" text DEFAULT 'false' NOT NULL;--> statement-breakpoint
ALTER TABLE "comments" ADD COLUMN "comment" text NOT NULL;--> statement-breakpoint
ALTER TABLE "comments" ADD COLUMN "is_initial" text DEFAULT 'false' NOT NULL;--> statement-breakpoint
ALTER TABLE "comments" ADD COLUMN "is_deleted" text DEFAULT 'false' NOT NULL;--> statement-breakpoint
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tickets" DROP COLUMN "description";--> statement-breakpoint
ALTER TABLE "comments" DROP COLUMN "content";