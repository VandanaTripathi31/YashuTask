import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

export const testDBConnection = async () => {
  try {
    const { rows } = await pool.query("SELECT * FROM task");
    console.log("DB connected successfully!");
    console.log("Task table data:", rows);
  } catch (error) {
    console.error("DB connection failed:", error);
  }
};
