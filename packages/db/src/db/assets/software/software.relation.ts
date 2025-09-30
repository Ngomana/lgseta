import { relations } from "drizzle-orm";
import { softwareTable } from "./software.table";
import { assetTable } from "../asset.table";

export const softwareRelations = relations(softwareTable, ({ one }) => ({
  asset: one(assetTable, {
    fields: [softwareTable.asset_id],
    references: [assetTable.id],
  }),
}));