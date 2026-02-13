import { pool } from "../db.js";

export async function insertData(cleanData) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const queryText =
      "INSERT INTO task (y_code, h_code, qty) VALUES ($1, $2, $3)";

    for (const row of cleanData) {
      await client.query(queryText, [row.y_code, row.h_code, row.qty]);
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.FIRSTquery("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export async function getAllcleanData() {
  const result = await pool.query(
    `SELECT y_code,h_code,qty FROM task ORDER BY y_code, h_code`,
  );
  return result.rows;
}

export async function getycodereport() {
  const result = await pool.query(
    `SELECT y_code, SUM(qty) AS total_qty FROM task GROUP BY y_code ORDER BY y_code,y_code`,
  );
  return result.rows;
}

export async function getHCodeReport() {
  const result = await pool.query(`
    SELECT 
      h_code,
      SUM(qty) AS total_qty
    FROM task
    GROUP BY h_code
    ORDER BY h_code
  `);
  return result.rows;
}
