
import { z } from "zod";

export const createCountrySchema = z.object({

    code: z
        .string()
        .trim()
        .length(2, "Country code must contain exactly 2 characters")
        .regex(/^[A-Z]{2}$/, "Country code must contain uppercase letters only"),

    name: z
        .string()
        .trim()
        .min(2, "Country name must contain at least 2 characters")
        .max(100, "Country name cannot exceed 100 characters"),

    phone_code: z
        .string()
        .trim()
        .max(10, "Phone code cannot exceed 10 characters")
        .nullable()
        .optional(),

    currency_code: z
        .string()
        .trim()
        .length(3, "Currency code must contain exactly 3 characters")
        .regex(/^[A-Z]{3}$/, "Currency code must contain uppercase letters only")
        .nullable()
        .optional()

});


export const updateCountrySchema = createCountrySchema.partial();

export type CreateCountryInput =
    z.infer<typeof createCountrySchema>;

export type UpdateCountryInput =
    z.infer<typeof updateCountrySchema>;
