
import { db } from "../../config/database";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

// Package interface
export interface TourPackage extends RowDataPacket {
    id: string;
    category_id: string;
    cancellation_policy_id: string | null;
    name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    duration_days: number;
    duration_nights: number;
    difficulty_level: "EASY" | "MODERATE" | "CHALLENGING";
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
    created_at: Date;
    updated_at: Date;
}

// Create package data
export interface CreatePackageData {
    id: string;
    category_id: string;
    cancellation_policy_id?: string | null;
    name: string;
    slug: string;
    short_description?: string | null;
    description?: string | null;
    duration_days: number;
    duration_nights: number;
    difficulty_level?: "EASY" | "MODERATE" | "CHALLENGING";
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

// Update package data
export interface UpdatePackageData {
    category_id: string;
    cancellation_policy_id?: string | null;
    name: string;
    slug: string;
    short_description?: string | null;
    description?: string | null;
    duration_days: number;
    duration_nights: number;
    difficulty_level?: "EASY" | "MODERATE" | "CHALLENGING";
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

// GET ALL PACKAGES
export async function findAll(): Promise<TourPackage[]> {
    const [rows] = await db.execute<TourPackage[]>(
        `SELECT * FROM tour_packages
         ORDER BY created_at DESC`
    );

    return rows;
}

// GET PACKAGE BY ID
export async function findById(
    id: string
): Promise<TourPackage | null> {

    const [rows] = await db.execute<TourPackage[]>(
        `SELECT * FROM tour_packages
         WHERE id = ?
         LIMIT 1`,
        [id]
    );

    return rows[0] ?? null;
}

// GET PACKAGE BY SLUG
export async function findBySlug(
    slug: string
): Promise<TourPackage | null> {

    const [rows] = await db.execute<TourPackage[]>(
        `SELECT * FROM tour_packages
         WHERE slug = ?
         LIMIT 1`,
        [slug]
    );

    return rows[0] ?? null;
}

// CREATE PACKAGE
export async function create(
    data: CreatePackageData
): Promise<ResultSetHeader> {

    const [result] = await db.execute<ResultSetHeader>(
        `INSERT INTO tour_packages (
            id,
            category_id,
            cancellation_policy_id,
            name,
            slug,
            short_description,
            description,
            duration_days,
            duration_nights,
            difficulty_level,
            status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            data.id,
            data.category_id,
            data.cancellation_policy_id ?? null,
            data.name,
            data.slug,
            data.short_description ?? null,
            data.description ?? null,
            data.duration_days,
            data.duration_nights,
            data.difficulty_level ?? "EASY",
            data.status ?? "DRAFT"
        ]
    );

    return result;
}

// UPDATE PACKAGE
export async function update(
    id: string,
    data: UpdatePackageData
): Promise<ResultSetHeader> {

    const [result] = await db.execute<ResultSetHeader>(
        `UPDATE tour_packages SET
            category_id = ?,
            cancellation_policy_id = ?,
            name = ?,
            slug = ?,
            short_description = ?,
            description = ?,
            duration_days = ?,
            duration_nights = ?,
            difficulty_level = ?,
            status = ?
         WHERE id = ?`,
        [
            data.category_id,
            data.cancellation_policy_id ?? null,
            data.name,
            data.slug,
            data.short_description ?? null,
            data.description ?? null,
            data.duration_days,
            data.duration_nights,
            data.difficulty_level ?? "EASY",
            data.status ?? "DRAFT",
            id
        ]
    );

    return result;
}


export async function deleteById(
    id: string
): Promise<ResultSetHeader> {

    const [result] = await db.execute<ResultSetHeader>(
        `DELETE FROM tour_packages
         WHERE id = ?`,
        [id]
    );

    return result;
}
