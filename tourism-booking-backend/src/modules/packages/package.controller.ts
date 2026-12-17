
import type { Request, Response, NextFunction } from "express";

import * as PackageService from "./package.service";

// GET ALL PACKAGES
export async function getAllPackages(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const packages = await PackageService.getAllPackages();

        return res.status(200).json({
            success: true,
            message: "Packages retrieved successfully",
            data: packages
        });

    } catch (error) {
        next(error);
    }
}

// GET PACKAGE BY ID
export async function getPackageById(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;
            if (typeof id !== "string") {
                res.status(400).json({
                    success: false,
                    message: "Invalied Customer ID",
                })
                return;
            }

        const tourPackage = await PackageService.getPackageById(id);

        return res.status(200).json({
            success: true,
            message: "Package retrieved successfully",
            data: tourPackage
        });

    } catch (error) {
        next(error);
    }
}

// GET PACKAGE BY SLUG
export async function getPackageBySlug(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const slug = req.params.id;

            if (typeof slug !== "string") {
            throw new Error("Invalid package ID");
        }
        const tourPackage = await PackageService.getPackageBySlug(slug);

        return res.status(200).json({
            success: true,
            message: "Package retrieved successfully",
            data: tourPackage
        });

    } catch (error) {
        next(error);
    }
}

// CREATE PACKAGE
export async function createPackage(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const tourPackage = await PackageService.createPackage(req.body);

        return res.status(201).json({
            success: true,
            message: "Package created successfully",
            data: tourPackage
        });

    } catch (error) {
        next(error);
    }
}

// UPDATE PACKAGE
export async function updatePackage(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
         const { id } = req.params;
            if (typeof id !== "string") {
                res.status(400).json({
                    success: false,
                    message: "Invalied Customer ID",
                })
                return;
            }

        const tourPackage = await PackageService.updatePackage(
            id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Package updated successfully",
            data: tourPackage
        });

    } catch (error) {
        next(error);
    }
}

// DELETE PACKAGE
export async function deletePackage(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
         const { id } = req.params;
            if (typeof id !== "string") {
                res.status(400).json({
                    success: false,
                    message: "Invalied Customer ID",
                })
                return;
            }

        await PackageService.deletePackage(id);

        return res.status(200).json({
            success: true,
            message: "Package deleted successfully"
        });

    } catch (error) {
        next(error);
    }
}
