import { relations } from "drizzle-orm";
import { licenseTable } from "./license.table";
import { assetTable } from "../asset.table";
import { softwareTable } from "../software/software.table";

export const licenseRelations = relations(licenseTable, ({ one }) => ({
  asset: one(assetTable, {
    fields: [licenseTable.asset_id],
    references: [assetTable.id],
  }),
  software: one(softwareTable, {
    fields: [licenseTable.software_id],
    references: [softwareTable.id],
  }),
}));