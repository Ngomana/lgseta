import z from "zod";

export const GetAssetDto = z.object({
  id: z.number().int().positive().optional(),
  asset_tag: z.string().min(1, { message: "Asset tag is required" }).max(50, { message: "Asset tag must be less than 50 characters" }),
  
  asset_type: z.enum(["Laptop", "Desktop", "Monitor", "Printer", "Server", "Network Device", "Office Equipment", "Other"]),
  make: z.string().max(50, { message: "Make must be less than 50 characters" }).optional(),
  model: z.string().max(100, { message: "Model must be less than 100 characters" }).optional(),
  serial_number: z.string().max(100, { message: "Serial number must be less than 100 characters" }).optional(),
  
  assigned_to: z.string().optional(),
  location: z.string().max(200, { message: "Location must be less than 200 characters" }).optional(),
  
  purchase_date: z.string().datetime().optional(),
  purchase_cost: z.number().positive().optional(),
  warranty_expiry: z.string().datetime().optional(),

  status: z.enum(["Active", "Retired", "In Repair", "Lost", "Disposed"]).optional(),
  is_deleted: z.boolean().optional(),
});

export type GetAssetDetails = z.infer<typeof GetAssetDto>;