import z from "zod";


export const updateSoftwareDto = z.object({
    id: z.number().int().positive({ message: "Software ID must be a positive integer" }),
    asset_id: z.number().int().positive({ message: "Asset ID must be a positive integer" }).optional(),
    name: z.string().max(50, { message: "Name must be less than 50 characters" }).optional(),
    publisher: z.string().max(100, { message: "Publisher must be less than 100 characters" }).optional(),
    category: z.string().max(100, { message: "Category must be less than 100 characters" }).optional(),
    version: z.string().max(50, { message: "Version must be less than 50 characters" }).optional(),
    installed: z.number().min(0, { message: "Installed count cannot be negative" }).optional(),
    licensed_count: z.number().min(0, { message: "Licensed count cannot be negative" }).optional(),
    status: z.string().optional(),
    is_deleted: z.boolean().optional(),
    updated_by: z.number().int().positive({ message: "Updated by must be a positive integer" }).optional(),
    updated_at: z.string().datetime().optional(),
});

export type UpdateSoftwareDetails = z.infer<typeof updateSoftwareDto>;