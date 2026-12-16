
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "../../config/database";

export interface CustomerProfile {
    id: string;
    user_id: string;
    nationality: string | null;
    date_of_birth: string | null;
    gender: string | null;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    preferred_language: string;
    created_at: string;
    updated_at: string;
}

export interface CreateCustomerProfileData {
    id: string;
    user_id: string;
    nationality?: string | null;
    date_of_birth?: string | null;
    gender?: string | null;
    emergency_contact_name?: string | null;
    emergency_contact_phone?: string | null;
    preferred_language?: string;
}

export interface UpdateCustomerProfileData {
    nationality?: string | null;
    date_of_birth?: string | null;
    gender?: string | null;
    emergency_contact_name?: string | null;
    emergency_contact_phone?: string | null;
    preferred_language?: string;
}

// Get all customer profiles
export async function findAll(): Promise<CustomerProfile[]> {
    const [rows] = await db.query<RowDataPacket[]>(
        "SELECT * FROM customer_profiles ORDER BY created_at DESC"
    );

    return rows as CustomerProfile[];
}

// Get customer profile by ID
export async function findById(
    id: string
): Promise<CustomerProfile | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
        "SELECT * FROM customer_profiles WHERE id = ? LIMIT 1",
        [id]
    );

    return (rows[0] as CustomerProfile) || null;
}

// Get customer profile by User ID
export async function findByUserId(
    userId: string
): Promise<CustomerProfile | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
        "SELECT * FROM customer_profiles WHERE user_id = ? LIMIT 1",
        [userId]
    );

    return (rows[0] as CustomerProfile) || null;
}

// Create customer profile
export async function create(
    data: CreateCustomerProfileData
): Promise<void> {
    await db.execute(
        `INSERT INTO customer_profiles (
            id,
            user_id,
            nationality,
            date_of_birth,
            gender,
            emergency_contact_name,
            emergency_contact_phone,
            preferred_language
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            data.id,
            data.user_id,
            data.nationality ?? null,
            data.date_of_birth ?? null,
            data.gender ?? null,
            data.emergency_contact_name ?? null,
            data.emergency_contact_phone ?? null,
            data.preferred_language ?? "en",
        ]
    );
}

// Update customer profile
export async function update(
    id: string,
    data: UpdateCustomerProfileData
): Promise<boolean> {
    const allowedFields: (keyof UpdateCustomerProfileData)[] = [
        "nationality",
        "date_of_birth",
        "gender",
        "emergency_contact_name",
        "emergency_contact_phone",
        "preferred_language",
    ];

    const fields = allowedFields.filter(
        (field) => data[field] !== undefined
    );

    if (fields.length === 0) return false;

    const values = fields.map((field) => data[field]);

    const sql = `UPDATE customer_profiles SET ${
        fields.map((field) => `\`${field}\` = ?`).join(", ")
    } WHERE id = ?`;

   const [result] = await db.query<ResultSetHeader>(
    sql,
    [...values, id]
);

    return result.affectedRows > 0;
}

// Delete customer profile
export async function deleteProfile(id: string): Promise<boolean> {
    const [result] = await db.execute<ResultSetHeader>(
        "DELETE FROM customer_profiles WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}
