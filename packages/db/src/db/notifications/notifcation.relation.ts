import { relations } from "drizzle-orm";
import { notificationTable } from "./notification.table";
import { userTable } from "../schema";

export const notificationRelations =  relations(notificationTable, ({ one }) => ({
    user: one(userTable, {
        fields: [notificationTable.user_id],
        references: [userTable.id],
    }),
}));