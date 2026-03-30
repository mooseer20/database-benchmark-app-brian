const express = require("express");
const cors = require("cors");
const sql = require("mssql");
const { Client: PgClient } = require("pg");
const mysql = require("mysql2/promise");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// -----------------------------
// Configs
// -----------------------------
const sqlserverConfig = {
  user: process.env.DB_SQLSERVER_USER,
  password: process.env.DB_SQLSERVER_PASSWORD,
  server: process.env.DB_SQLSERVER_HOST,
  database: process.env.DB_SQLSERVER_NAME,
  options: { encrypt: false, trustServerCertificate: true },
};

const postgresConfig = {
  user: process.env.DB_POSTGRES_USER,
  host: process.env.DB_POSTGRES_HOST,
  database: process.env.DB_POSTGRES_NAME,
  password: process.env.DB_POSTGRES_PASSWORD,
  port: 5432,
};

const mysqlConfig = {
  host: process.env.DB_MYSQL_HOST,
  user: process.env.DB_MYSQL_USER,
  password: process.env.DB_MYSQL_PASSWORD,
  database: process.env.DB_MYSQL_NAME,
};

const mariadbConfig = {
  host: process.env.DB_MARIADB_HOST,
  user: process.env.DB_MARIADB_USER,
  password: process.env.DB_MARIADB_PASSWORD,
  database: process.env.DB_MARIADB_NAME,
};

const mongoUri = `mongodb://admin:adminpass@${process.env.DB_MONGO_HOST}:${process.env.DB_MONGO_PORT}/shop?authSource=admin`;

// -----------------------------
// MongoDB connection
// -----------------------------
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Mongo connected"))
  .catch(err => console.error("Mongo connection error:", err));

// -----------------------------
// SQL Server Init Scripts
// -----------------------------
const runSqlServerInit = async () => {
  const initDir = path.join(__dirname, "../sqlserver/init");
  if (!fs.existsSync(initDir)) return;

  const files = fs.readdirSync(initDir)
    .filter(file => file.endsWith(".sql"))
    .sort();

  if (files.length === 0) return;

  try {
    const pool = await sql.connect(sqlserverConfig);
    console.log("Running SQL Server init scripts...");

    for (const file of files) {
      const script = fs.readFileSync(path.join(initDir, file), "utf8");
      console.log("Executing:", file);
      await pool.request().batch(script);
    }

    console.log("SQL Server init completed!");
  } catch (err) {
    console.error("SQL Server init error:", err);
  }
};

// -----------------------------
// Query API
// -----------------------------
app.post("/query", async (req, res) => {
  const { dbType, query } = req.body;

  try {
    let result;

    switch (dbType) {
      case "sqlserver":
        const pool = await sql.connect(sqlserverConfig);
        const sqlResult = await pool.request().query(query);
        result = sqlResult.recordset;
        break;

      case "postgres":
        const pgClient = new PgClient(postgresConfig);
        await pgClient.connect();
        const pgResult = await pgClient.query(query);
        result = pgResult.rows;
        await pgClient.end();
        break;

      case "mysql":
        const mysqlConn = await mysql.createConnection(mysqlConfig);
        const [mysqlRows] = await mysqlConn.execute(query);
        result = mysqlRows;
        await mysqlConn.end();
        break;

      case "mariadb":
        const mariadbConn = await mysql.createConnection(mariadbConfig);
        const [mariaRows] = await mariadbConn.execute(query);
        result = mariaRows;
        await mariadbConn.end();
        break;

      case "mongo":
        const { collection, filter } = JSON.parse(query);
        const docs = await mongoose.connection.collection(collection).find(filter || {}).toArray();
        result = docs;
        break;

      default:
        return res.status(400).json({ error: "Unknown dbType" });
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// -----------------------------
// Start backend after SQL Server init
// -----------------------------
runSqlServerInit().then(() => {
  app.listen(5003, () => console.log("Backend running on port 5003"));
});
