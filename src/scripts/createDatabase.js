require("dotenv").config();
const os = require("os");
const { Client } = require("pg");

const databaseName = process.env.DB_NAME || "flora";

if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(databaseName)) {
  throw new Error("DB_NAME contains unsupported characters");
}

const buildAdminConfig = () => {
  if (process.env.DATABASE_URL) {
    const connectionUrl = new URL(process.env.DATABASE_URL);
    connectionUrl.pathname = "/postgres";
    return { connectionString: connectionUrl.toString() };
  }

  return {
    database: "postgres",
    user:
      process.env.DB_USER ||
      process.env.PGUSER ||
      process.env.USER ||
      os.userInfo().username,
    password: process.env.DB_PASSWORD || process.env.PGPASSWORD || "",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
  };
};

const createDatabase = async () => {
  const client = new Client(buildAdminConfig());
  await client.connect();

  const result = await client.query(
    "SELECT 1 FROM pg_database WHERE datname = $1",
    [databaseName],
  );

  if (result.rowCount === 0) {
    await client.query(`CREATE DATABASE "${databaseName}"`);
    console.info(`Database ${databaseName} created`);
  } else {
    console.info(`Database ${databaseName} already exists`);
  }

  await client.end();
};

createDatabase().catch((error) => {
  const message =
    error?.cause?.message || error?.message || "Unknown PostgreSQL error";
  console.error(`Could not create database: ${message}`);
  console.error("Make sure PostgreSQL is installed and running.");
  process.exit(1);
});
