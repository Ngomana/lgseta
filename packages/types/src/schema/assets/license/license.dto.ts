import z from "zod";


export const postLicenseDto = z.object({
    asset_id: z.number().int().positive({ message: "Asset ID must be a positive integer" }),
    software_id: z.number().int().positive({ message: "Software ID must be a positive integer" }),
    name: z.string().min(1, { message: "License name is required" }),
    vendor: z.string().min(1, { message: "Vendor is required" }),
    type: z.string().min(1, { message: "License type is required" }).max(255, { message: "License type must be less than 255 characters" }),
    expiry_date: z.string().datetime().optional(),
    purchase_date: z.string().datetime().optional(),
    purchase_cost: z.number().int().positive().optional(),
    quantity: z.number().int().positive({ message: "Quantity must be a positive integer" }).default(1),
    allocated_count: z.number().int().min(0, { message: "Allocated count cannot be negative" }).default(0),
    status: z.enum(["active", "expired", "revoked", "pending"]).default("active"),
    updated_by: z.number().int().positive().optional(),
    is_deleted: z.boolean().default(false),
});

export type PostLicenseDetails = z.infer<typeof postLicenseDto>;

