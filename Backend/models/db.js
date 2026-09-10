const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

let connectionString = process.env.DB_URL || "";

if (!connectionString) {
  console.warn("⚠️ WARNING: DB_URL is not set in environment variables.");
}

// Clean channel_binding if present for node-postgres (pg) compatibility
const cleanConnectionString = connectionString.replace(/[\?&]channel_binding=[^&]*/g, "");

// Check if connection is to Neon cloud or SSL required
const isCloudDb = cleanConnectionString.includes("neon.tech") || cleanConnectionString.includes("sslmode=");

const pool = new Pool({
  connectionString: cleanConnectionString,
  ssl: isCloudDb ? { rejectUnauthorized: false } : false,
});

// Auto-initialize schema in Neon DB if tables are missing
pool.connect(async (err, client, release) => {
  if (err) {
    console.error("❌ Neon Database Connection Error:", err.message);
    return;
  }
  console.log("⚡ Connected to Neon PostgreSQL database successfully!");
  release();

  try {
    // Ensure role table and default roles exist in Neon DB
    await pool.query(`
      CREATE TABLE IF NOT EXISTS role (
        role_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        role_name VARCHAR NOT NULL UNIQUE
      );
      INSERT INTO role (role_name) VALUES ('Admin'), ('User') ON CONFLICT DO NOTHING;
    `);

    const tableCheck = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema='public' AND table_name='users'
    `);

    if (tableCheck.rows.length === 0) {
      console.log("📦 Creating tables & seeding initial data in Neon DB...");
      const schemaPath = path.join(__dirname, "schema.sql");
      if (fs.existsSync(schemaPath)) {
        const schemaSql = fs.readFileSync(schemaPath, "utf8");
        await pool.query(schemaSql);
        console.log("✅ Tables & initial data created in Neon DB successfully!");
      }
    }
  } catch (schemaErr) {
    console.error("Schema check warning:", schemaErr.message);
  }

});

module.exports = { pool };
