
import mysql, { type Pool } from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const db: Pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database:
    process.env.DB_NAME || "tourism_booking_platform",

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
