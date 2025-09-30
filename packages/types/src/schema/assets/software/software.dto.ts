import z from "zod";


export const postSoftwareDto = z.object({
    asset_id: z.number().int().positive(),
    title: z.string().max(50, { message: "Title must be less than 50 characters" }),
    publisher: z.string().max(100, { message: "Publisher must be less than 100 characters" }),
    category: z.string().max(100, { message: "Category must be less than 100 characters" }).optional(),
    version: z.string().max(50, { message: "Version must be less than 50 characters" }).optional(),
    installed: z.number().min(0, { message: "Installed count cannot be negative" }).optional(),
    licensed_count: z.number().min(0, { message: "Licensed count cannot be negative" }).optional(),
    status: z.string().optional(),
    created_at: z.string().datetime().optional(),
    updated_at: z.string().datetime().optional(),
    created_by: z.number().int().positive({ message: "Created by must be a positive integer" }),
    is_deleted: z.boolean().default(false),
});

export type PostSoftwareDetails = z.infer<typeof postSoftwareDto>;