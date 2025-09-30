import z from "zod";


export const updateLicenseDto = z.object({
    id: z.number().int().positive({ message: "License ID must be a positive integer" }),
    asset_id: z.number().int().positive({ message: "Asset ID must be a positive integer" }).optional(),
    software_id: z.number().int().positive({ message: "Software ID must be a positive integer" }).optional(),
    name: z.string().min(1, { message: "License name is required" }).optional(),
    vendor: z.string().min(1, { message: "Vendor is required" }).optional(),
    type: z.string().min(1, { message: "License type is required" }).max(255, { message: "License type must be less than 255 characters" }).optional(),
    expiry_date: z.string().datetime().optional(),
    purchase_date: z.string().datetime().optional(),
    purchase_cost: z.number().int().positive().optional(),
    quantity: z.number().int().positive({ message: "Quantity must be a positive integer" }).optional(),
    allocated_count: z.number().int().min(0, { message: "Allocated count cannot be negative" }).optional(),
    status: z.enum(["active", "expired", "revoked", "pending"]).optional(),
    updated_by: z.number().int().positive({ message: "Updated by must be a positive integer" }).optional(),
    is_deleted: z.boolean().optional(),
});

export type UpdateLicenseDetails = z.infer<typeof updateLicenseDto>;