const os = require("os");
const { Sequelize } = require("sequelize");

const getDatabaseOptions = () => ({
  database: process.env.DB_NAME || "flora",
  username:
    process.env.DB_USER || process.env.PGUSER || process.env.USER || os.userInfo().username,
  password: process.env.DB_PASSWORD || process.env.PGPASSWORD || "",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
});

const commonOptions = {
  dialect: "postgres",
  logging: false,
  define: {
    freezeTableName: true,
  },
};

const createSequelize = () => {
  if (process.env.DATABASE_URL) {
    return new Sequelize(process.env.DATABASE_URL, {
      ...commonOptions,
      dialectOptions:
        process.env.NODE_ENV === "production"
          ? {
              ssl: {
                require: true,
                rejectUnauthorized: false,
              },
            }
          : {},
    });
  }

  const options = getDatabaseOptions();

  return new Sequelize(options.database, options.username, options.password, {
    ...commonOptions,
    host: options.host,
    port: options.port,
  });
};

const sequelize = createSequelize();

const connectDatabase = async () => {
  await sequelize.authenticate();
  console.info("Database connection successful");
};

module.exports = {
  sequelize,
  connectDatabase,
  getDatabaseOptions,
};
