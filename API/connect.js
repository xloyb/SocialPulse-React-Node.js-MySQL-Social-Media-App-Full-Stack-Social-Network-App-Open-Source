import mysql from "mysql";

export const db = mysql.createPool({
  connectionLimit: 10,
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "mydevify_social",
});

// More error handling for the pool
db.on("error", (err) => {
  console.error("MySQL pool error:", err);
});