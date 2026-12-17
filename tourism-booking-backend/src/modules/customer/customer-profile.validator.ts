
import { z } from "zod";

// CREATE CUSTOMER PROFILE
export const createCustomerProfileSchema = z.object({

    user_id: z
        .string()
        .uuid("Invalid user ID"),

    nationality: z
        .string()
        .trim()
        .max(100, "Nationality cannot exceed 100 characters")
        .nullable()
        .optional(),

    date_of_birth: z
        .string()
        .regex(
            /^\d{4}-\d{2}-\d{2}$/,
            "Date of birth must be in YYYY-MM-DD format"
        )
        .nullable()
        .optional(),

    gender: z
        .string()
        .trim()
        .max(20, "Gender cannot exceed 20 characters")
        .nullable()
        .optional(),

    emergency_contact_name: z
        .string()
        .trim()
        .max(150, "Emergency contact name cannot exceed 150 characters")
        .nullable()
        .optional(),

    emergency_contact_phone: z
        .string()
        .trim()
        .max(20, "Emergency contact phone cannot exceed 20 characters")
        .nullable()
        .optional(),

    preferred_language: z
        .string()
        .trim()
        .min(2, "Preferred language must contain at least 2 characters")
        .max(10, "Preferred language cannot exceed 10 characters")
        .optional()

});

// UPDATE CUSTOMER PROFILE
export const updateCustomerProfileSchema =
    createCustomerProfileSchema
        .omit({ user_id: true })
        .partial();

// TYPES
export type CreateCustomerProfileInput =
    z.infer<typeof createCustomerProfileSchema>;

export type UpdateCustomerProfileInput =
    z.infer<typeof updateCustomerProfileSchema>;
