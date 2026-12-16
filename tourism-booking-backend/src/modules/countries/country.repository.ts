import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "../../config/database";

export interface Country{
    id: string;
    code: string;
    name: string;
    phone_code: string | null;
    currency_code: string | null;
    created_at: string;
    update_at: string;
}
export interface CreateCountryData{
    id: string;
    code: string;
    name: string;
    phone_code?: string | null;
    currency_code: string | null;
}

export interface UpdateCountryData{
    code?: string;
    name?: string;
    phone_code?: string | null;
    currency_code?: string | null;

}

export async function findAll(): Promise<Country[]>{
    const [rows] = await db.query<RowDataPacket[]>(
        "SELECT * FROM countries ORDER BY name ASC"
    );
    return rows as Country[];
    
}


export async function findById(id: string): Promise<Country | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
        "SELECT * FROM countries WHERE id = ? LIMIT 1",
        [id]

    );
    return (rows[0] as Country) || null
    
}

export async function create(data: CreateCountryData): Promise<void> {
    await db.execute(
        `INSERT INTO countries
      (id, code, name, phone_code, currency_code)
     VALUES (?, ?, ?, ?, ?)`,
        [
            data.id,
            data.code,
            data.name,
            data.phone_code ?? null,
            data.currency_code ?? null,
        ]
    );
}



export async function update(
  id: string,
  data: UpdateCountryData
): Promise<boolean> {

  const fields = Object.entries(data).filter(
    ([, value]) => value !== undefined
  );

  if (fields.length === 0) {
    return false;
  }

  const allowedFields = ["code", "name", "phone_code", "currency_code"];

  for (const [field] of fields) {
    if (!allowedFields.includes(field)) {
      throw new Error("Invalid country field");
    }
  }

  const sql = `
    UPDATE countries
    SET ${fields.map(([field]) => `\`${field}\` = ?`).join(", ")}
    WHERE id = ?
  `;

  const values = fields.map(([, value]) => value);

  const [result] = await db.execute<ResultSetHeader>(
    sql,
    [...values, id]
  );

  return result.affectedRows > 0;
}



export async function deleteCountry(id: string): Promise<Boolean> {
    const [result] = await db.execute<ResultSetHeader>(
        "DELETE FROM countries WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0
    
}

