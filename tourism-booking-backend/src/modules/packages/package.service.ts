
import { randomUUID } from "crypto";

import * as PackageRepository from "./package.repository";

import type {
    CreatePackageData,
    UpdatePackageData,
    TourPackage
} from "./package.repository";


// GET ALL PACKAGES
export async function getAllPackages(): Promise<TourPackage[]> {
    return await PackageRepository.findAll();
}

// GET PACKAGE BY ID
export async function getPackageById(
    id: string
): Promise<TourPackage> {

    const tourPackage = await PackageRepository.findById(id);

    if (!tourPackage) {
        throw new Error("Tour package not found");
    }

    return tourPackage;
}

// GET PACKAGE BY SLUG
export async function getPackageBySlug(
    slug: string
): Promise<TourPackage> {

    const tourPackage = await PackageRepository.findBySlug(slug);

    if (!tourPackage) {
        throw new Error("Tour package not found");
    }

    return tourPackage;
}

// CREATE PACKAGE
export async function createPackage(
    data: Omit<CreatePackageData, "id">
): Promise<TourPackage> {

    // Check duplicate slug
    const existingPackage = await PackageRepository.findBySlug(
        data.slug
    );

    if (existingPackage) {
        throw new Error("Package slug already exists");
    }

    // Generate UUID
    const id = randomUUID();

    await PackageRepository.create({
        ...data,
        id
    });

    // Return created package
    const newPackage = await PackageRepository.findById(id);

    if (!newPackage) {
        throw new Error("Failed to create tour package");
    }

    return newPackage;
}

// UPDATE PACKAGE
export async function updatePackage(
    id: string,
    data: UpdatePackageData
): Promise<TourPackage> {

    // Check package exists
    const existingPackage = await PackageRepository.findById(id);

    if (!existingPackage) {
        throw new Error("Tour package not found");
    }

    // Check duplicate slug
    const duplicateSlug = await PackageRepository.findBySlug(
        data.slug
    );

    if (duplicateSlug && duplicateSlug.id !== id) {
        throw new Error("Package slug already exists");
    }

    await PackageRepository.update(id, data);

    const updatedPackage = await PackageRepository.findById(id);

    if (!updatedPackage) {
        throw new Error("Failed to update tour package");
    }

    return updatedPackage;
}

// DELETE PACKAGE
export async function deletePackage(id: string): Promise<void> {

    // Check package exists
    const existingPackage = await PackageRepository.findById(id);

    if (!existingPackage) {
        throw new Error("Tour package not found");
    }

    await PackageRepository.deleteById(id);
}
