const mysql = require("mysql2/promise");
require("dotenv").config();

const config = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool;

async function initPoolWithRetry(retries = 5, delayMs = 2000) {
  for (let i = 1; i <= retries; i++) {
    try {
      pool = mysql.createPool(config);
      const conn = await pool.getConnection();
      await conn.ping();
      conn.release();
      console.log("✅ Conexión a MySQL OK");
      return pool;
    } catch (err) {
      console.error(`❌ Falló conexión MySQL (intento ${i}/${retries}):`, err.message);
      if (i === retries) throw err;
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
}

function getPool() {
  if (!pool) throw new Error("Pool no inicializado. Llama a initPoolWithRetry() antes.");
  return pool;
}

module.exports = { initPoolWithRetry, getPool };
