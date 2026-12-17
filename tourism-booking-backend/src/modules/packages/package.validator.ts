
import { z } from "zod";

export const createPackageSchema = z.object({

    category_id: z
        .string()
        .uuid("Invalid category ID"),

    cancellation_policy_id: z
        .string()
        .uuid("Invalid cancellation policy ID")
        .nullable()
        .optional(),

    name: z
        .string()
        .trim()
        .min(3, "Package name must contain at least 3 characters")
        .max(200, "Package name cannot exceed 200 characters"),

    slug: z
        .string()
        .trim()
        .min(3, "Slug must contain at least 3 characters")
        .max(220, "Slug cannot exceed 220 characters")
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Slug must contain lowercase letters, numbers and hyphens only"
        ),

    short_description: z
        .string()
        .trim()
        .max(500, "Short description cannot exceed 500 characters")
        .nullable()
        .optional(),

    description: z
        .string()
        .nullable()
        .optional(),

    duration_days: z
        .number()
        .int("Duration days must be an integer")
        .positive("Duration days must be greater than zero"),

    duration_nights: z
        .number()
        .int("Duration nights must be an integer")
        .nonnegative("Duration nights cannot be negative"),

    difficulty_level: z
        .enum(["EASY", "MODERATE", "CHALLENGING"])
        .optional(),

    status: z
        .enum(["DRAFT", "PUBLISHED", "ARCHIVED"])
        .optional()

});

export const updatePackageSchema = createPackageSchema;

export type CreatePackageInput = z.infer<
    typeof createPackageSchema
>;

export type UpdatePackageInput = z.infer<
    typeof updatePackageSchema
>;
