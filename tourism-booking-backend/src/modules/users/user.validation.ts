
import { z } from "zod";

// USER STATUS
const userStatusSchema = z.enum([
    "PENDING",
    "ACTIVE",
    "SUSPENDED",
    "INACTIVE"
]);

// UPDATE USER VALIDATION
export const updateUserSchema = z.object({

    first_name: z
        .string()
        .trim()
        .min(2, "First name must contain at least 2 characters")
        .max(100, "First name cannot exceed 100 characters")
        .optional(),

    last_name: z
        .string()
        .trim()
        .max(100, "Last name cannot exceed 100 characters")
        .nullable()
        .optional(),

    phone: z
        .string()
        .trim()
        .max(20, "Phone number cannot exceed 20 characters")
        .nullable()
        .optional()

}).strict().refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "At least one field is required for update"
    }
);

// UPDATE USER STATUS VALIDATION
export const updateUserStatusSchema = z.object({

    status: userStatusSchema

}).strict();

// ASSIGN ROLE VALIDATION
export const assignRoleSchema = z.object({

    roleId: z
        .string()
        .trim()
        .min(1, "Role ID is required")
        .max(36, "Invalid Role ID")

}).strict();

// USER ID PARAM VALIDATION
export const userIdParamSchema = z.object({

    id: z
        .string()
        .min(1, "User ID is required")
        .max(36, "Invalid User ID")

}).strict();

// REMOVE ROLE PARAM VALIDATION
export const removeRoleParamSchema = z.object({

    id: z
        .string()
        .min(1, "User ID is required")
        .max(36, "Invalid User ID"),

    roleId: z
        .string()
        .min(1, "Role ID is required")
        .max(36, "Invalid Role ID")

}).strict();

// TYPES
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;

export type AssignRoleInput = z.infer<typeof assignRoleSchema>;
