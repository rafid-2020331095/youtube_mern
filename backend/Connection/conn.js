const { Pool } = require("pg");
const { drizzle } = require("drizzle-orm/node-postgres");
const schema = require("../Modals/user");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false // optional for local DB without SSL
});

const db = drizzle(pool, { schema });

console.log("✅ PostgreSQL + Drizzle connected!");

module.exports = db;
