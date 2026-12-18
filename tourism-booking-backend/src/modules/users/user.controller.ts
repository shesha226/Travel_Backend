
import type { Request, Response, NextFunction } from "express";

import * as UserService from "./user.service";

// GET ALL USERS
export async function getAllUsers(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const users = await UserService.getAllUsers();

        return res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: users
        });

    } catch (error) {
        next(error);
    }
}

// GET USER BY ID
export async function getUserById(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
            return;
        }

        const user = await UserService.getUserById(id);

        return res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
}

// UPDATE USER
export async function updateUser(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
            return;
        }

        const user = await UserService.updateUser(
            id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
}

// UPDATE USER STATUS
export async function changeUserStatus(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
            return;
        }

        const { status } = req.body;

        if (typeof status !== "string") {
            res.status(400).json({
                success: false,
                message: "Valid user status is required"
            });
            return;
        }

        const user = await UserService.changeUserStatus(
            id,
            status as "PENDING" | "ACTIVE" | "SUSPENDED" | "INACTIVE"
        );

        return res.status(200).json({
            success: true,
            message: "User status updated successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
}

// DEACTIVATE USER
export async function deactivateUser(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
            return;
        }

        await UserService.deactivateUser(id);

        return res.status(200).json({
            success: true,
            message: "User deactivated successfully"
        });

    } catch (error) {
        next(error);
    }
}

// GET USER ROLES
export async function getUserRoles(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
            return;
        }

        const roles = await UserService.getUserRoles(id);

        return res.status(200).json({
            success: true,
            message: "User roles retrieved successfully",
            data: roles
        });

    } catch (error) {
        next(error);
    }
}

// ASSIGN ROLE TO USER
export async function assignRole(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;
        const { roleId } = req.body;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
            return;
        }

        if (typeof roleId !== "string" || !roleId.trim()) {
            res.status(400).json({
                success: false,
                message: "Valid Role ID is required"
            });
            return;
        }

        await UserService.assignRole(id, roleId);

        return res.status(200).json({
            success: true,
            message: "Role assigned successfully"
        });

    } catch (error) {
        next(error);
    }
}

// REMOVE USER ROLE
export async function removeRole(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id, roleId } = req.params;

        if (
            typeof id !== "string" ||
            typeof roleId !== "string"
        ) {
            res.status(400).json({
                success: false,
                message: "Invalid User ID or Role ID"
            });
            return;
        }

        await UserService.removeUserRole(id, roleId);

        return res.status(200).json({
            success: true,
            message: "Role removed successfully"
        });

    } catch (error) {
        next(error);
    }
}
