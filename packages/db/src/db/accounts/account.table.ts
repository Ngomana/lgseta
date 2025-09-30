import {
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { userTable } from "../schema";

export const accountTable = pgTable("accounts", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id")
    .references(() => userTable.id)
    .notNull(),
  first_name: text("first_name").notNull(),
  last_name: text("last_name").notNull(),
  profile_image: jsonb("profile_image"),
  contact_number: text("contact_number"),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});
