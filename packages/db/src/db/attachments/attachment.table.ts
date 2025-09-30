//create an attachments table to store files for tickets only

import { pgTable, serial, integer, varchar, timestamp, boolean, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commentTable } from "../comment/comment.table";
import { userTable } from "../users/user.table";
import { ticketTable } from "../ticket/ticket.table";

export const attachmentsTable = pgTable("attachments", {
  id: serial("id").primaryKey(),
  
  // What is this attached to?
  ticket_id: integer("ticket_id").references(() => ticketTable.id),
  comment_id: integer("comment_id").references(() => commentTable.id),

  // File details
  original_filename: varchar("original_filename", { length: 255 }).notNull(),
  stored_filename: varchar("stored_filename", { length: 255 }).notNull(), // UUID-based
  file_path: varchar("file_path", { length: 500 }).notNull(), // Full storage path
  file_size: integer("file_size").notNull(), // In bytes
  mime_type: varchar("mime_type", { length: 100 }).notNull(),
  file_extension: varchar("file_extension", { length: 10 }),
  
  // Metadata
  uploaded_by: integer("uploaded_by").references(() => userTable.id).notNull(),
  upload_source: varchar("upload_source", { length: 50 }).default("web"), // 'web', 'email', 'mobile'
  
  // Security & Status
  is_image: boolean("is_image").default(false),
  is_public: boolean("is_public").default(false), // For sharing outside organization
  virus_scanned: boolean("virus_scanned").default(false),
  scan_result: varchar("scan_result", { length: 50 }), // 'clean', 'infected', 'pending'
  
  created_at: timestamp("created_at").defaultNow(),
}, (table) => ({
  // Ensure attachment belongs to either ticket OR comment, not both
  checkAttachmentParent: check("check_attachment_parent", 
    sql`(ticket_id IS NOT NULL AND comment_id IS NULL) OR (ticket_id IS NULL AND comment_id IS NOT NULL)`
  ),
}));