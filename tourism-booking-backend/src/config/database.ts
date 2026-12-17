import path from "path";
import dotenv from "dotenv";

dotenv.config({
    path: path.resolve(process.cwd(), "src", ".env")
});

import mysql, { type Pool } from "mysql2/promise";

console.log("========== DATABASE CONFIG ==========");
console.log("DB HOST:", process.env.DB_HOST);
console.log("DB USER:", process.env.DB_USER);
console.log("PASSWORD EXISTS:", !!process.env.DB_PASSWORD);
console.log("DB NAME:", process.env.DB_NAME);
console.log("=====================================");

export const db: Pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "tourism_booking_platform",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone: "Z",
    dateStrings: true,
});
export async function testDatabaseConnection(): Promise<void> {
    const connection = await db.getConnection();

    try {
        await connection.ping();
        console.log("MySQL Database Connected Successfully!");
    } finally {
        connection.release();
    }
}
