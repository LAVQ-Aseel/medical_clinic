require("dotenv").config();
const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

let connectionString = process.env.DB_URL || "";
// Clean channel_binding if present for node-postgres compatibility
connectionString = connectionString.replace(/[\?&]channel_binding=[^&]*/, "");

console.log("Testing connection to Neon DB...");

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

async function testConnection() {
  try {
    const res = await pool.query("SELECT NOW() as now_time, current_database()");
    console.log("✅ Neon DB Connection Success! Server time:", res.rows[0].now_time, "DB:", res.rows[0].current_database);

    // Check if tables exist
    const tablesRes = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema='public'
    `);
    console.log("Existing tables in Neon DB:", tablesRes.rows.map(r => r.table_name));

    if (!tablesRes.rows.some(r => r.table_name === 'users')) {
      console.log("⚠️ Table 'users' not found in Neon DB! Applying schema.sql...");
      const schemaSql = fs.readFileSync(path.join(__dirname, "models", "schema.sql"), "utf8");
      await pool.query(schemaSql);
      console.log("✅ Tables created and seeded in Neon DB successfully!");
    } else {
      const usersCount = await pool.query("SELECT COUNT(*) FROM users");
      console.log("Current user count in Neon DB:", usersCount.rows[0].count);
    }
  } catch (err) {
    console.error("❌ Neon DB Error:", err.message);
  } finally {
    await pool.end();
  }
}

testConnection();
