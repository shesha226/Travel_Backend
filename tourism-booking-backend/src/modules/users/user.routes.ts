
import { Router } from "express";

import * as UserController from "./user.controller";

// Validation middleware
import { validate } from "../../middlewares/validate.middleware";

// Validation schemas
import {
    updateUserSchema,
    updateUserStatusSchema,
    assignRoleSchema,
    userIdParamSchema,
    removeRoleParamSchema
} from "./user.validation";

const router = Router();

// GET ALL USERS
router.get(
    "/",
    UserController.getAllUsers
);

// GET USER BY ID
router.get(
    "/:id",
    validate(userIdParamSchema, "params"),
    UserController.getUserById
);

// UPDATE USER
router.put(
    "/:id",
    validate(userIdParamSchema, "params"),
    validate(updateUserSchema, "body"),
    UserController.updateUser
);

// UPDATE USER STATUS
router.patch(
    "/:id/status",
    validate(userIdParamSchema, "params"),
    validate(updateUserStatusSchema, "body"),
    UserController.changeUserStatus
);

// DEACTIVATE USER
router.patch(
    "/:id/deactivate",
    validate(userIdParamSchema, "params"),
    UserController.deactivateUser
);

// GET USER ROLES
router.get(
    "/:id/roles",
    validate(userIdParamSchema, "params"),
    UserController.getUserRoles
);

// ASSIGN ROLE TO USER
router.post(
    "/:id/roles",
    validate(userIdParamSchema, "params"),
    validate(assignRoleSchema, "body"),
    UserController.assignRole
);

// REMOVE ROLE FROM USER
router.delete(
    "/:id/roles/:roleId",
    validate(removeRoleParamSchema, "params"),
    UserController.removeRole
);

export default router;
