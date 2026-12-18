
import { db } from "../../config/database";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

// USER INTERFACE
export interface User extends RowDataPacket {
    id: string;
    first_name: string;
    last_name: string | null;
    email: string;
    phone: string | null;
    status: "PENDING" | "ACTIVE" | "SUSPENDED" | "INACTIVE";
    email_verified_at: Date | null;
    created_at: Date;
    updated_at: Date;
}

// USER WITH PASSWORD HASH
export interface UserWithPassword extends User {
    password_hash: string;
}

// CREATE USER DATA
export interface CreateUserData {
    id: string;
    first_name: string;
    last_name?: string | null;
    email: string;
    password_hash: string;
    phone?: string | null;
    status?: "PENDING" | "ACTIVE" | "SUSPENDED" | "INACTIVE";
}

// UPDATE USER DATA
export interface UpdateUserData {
    first_name?: string;
    last_name?: string | null;
    phone?: string | null;
}

// GET ALL USERS
export async function findAll(): Promise<User[]> {
    const [rows] = await db.execute<User[]>(
        `SELECT
            id,
            first_name,
            last_name,
            email,
            phone,
            status,
            email_verified_at,
            created_at,
            updated_at
         FROM users
         ORDER BY created_at DESC`
    );

    return rows;
}

// GET USER BY ID
export async function findById(
    id: string
): Promise<User | null> {

    const [rows] = await db.execute<User[]>(
        `SELECT
            id,
            first_name,
            last_name,
            email,
            phone,
            status,
            email_verified_at,
            created_at,
            updated_at
         FROM users
         WHERE id = ?
         LIMIT 1`,
        [id]
    );

    return rows[0] ?? null;
}

// GET USER BY EMAIL
// Used for authentication
export async function findByEmail(
    email: string
): Promise<UserWithPassword | null> {

    const [rows] = await db.execute<UserWithPassword[]>(
        `SELECT *
         FROM users
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return rows[0] ?? null;
}

// CREATE USER
export async function create(
    data: CreateUserData
): Promise<void> {

    await db.execute(
        `INSERT INTO users (
            id,
            first_name,
            last_name,
            email,
            password_hash,
            phone,
            status
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            data.id,
            data.first_name,
            data.last_name ?? null,
            data.email,
            data.password_hash,
            data.phone ?? null,
            data.status ?? "PENDING"
        ]
    );
}

// UPDATE USER
export async function update(
    id: string,
    data: UpdateUserData
): Promise<boolean> {

    const allowedFields: (keyof UpdateUserData)[] = [
        "first_name",
        "last_name",
        "phone"
    ];

    const fields = allowedFields.filter(
        (field) => data[field] !== undefined
    );

    if (fields.length === 0) {
        return false;
    }

    const setClause = fields
        .map((field) => `${field} = ?`)
        .join(", ");

    const values = fields.map((field) => data[field]);

    const [result] = await db.execute<ResultSetHeader>(
    `UPDATE users SET ${setClause} WHERE id = ?`,
    [...values, id] as (string | number | Date | null)[]
);

    return result.affectedRows > 0;
}

// UPDATE USER STATUS
export async function updateStatus(
    id: string,
    status: User["status"]
): Promise<boolean> {

    const [result] = await db.execute<ResultSetHeader>(
        `UPDATE users
         SET status = ?
         WHERE id = ?`,
        [status, id]
    );

    return result.affectedRows > 0;
}

// DEACTIVATE USER
export async function deactivate(
    id: string
): Promise<boolean> {

    return updateStatus(id, "INACTIVE");
}

// GET USER ROLES
export async function findUserRoles(
    userId: string
): Promise<RowDataPacket[]> {

    const [rows] = await db.execute<RowDataPacket[]>(
        `SELECT
            r.id,
            r.name,
            r.description,
            ur.assigned_at
         FROM user_roles ur
         INNER JOIN roles r ON r.id = ur.role_id
         WHERE ur.user_id = ?`,
        [userId]
    );

    return rows;
}

// ASSIGN ROLE TO USER
export async function assignRole(
    userId: string,
    roleId: string
): Promise<void> {

    await db.execute(
        `INSERT INTO user_roles (user_id, role_id)
         VALUES (?, ?)`,
        [userId, roleId]
    );
}

// REMOVE USER ROLE
export async function removeRole(
    userId: string,
    roleId: string
): Promise<boolean> {

    const [result] = await db.execute<ResultSetHeader>(
        `DELETE FROM user_roles
         WHERE user_id = ? AND role_id = ?`,
        [userId, roleId]
    );

    return result.affectedRows > 0;
}
