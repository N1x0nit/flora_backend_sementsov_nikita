require("dotenv").config();
const app = require("./app");
const Bouquet = require("./models/Bouquet");
const { connectDatabase, sequelize } = require("./config/database");
const seedDatabase = require("./services/seedService");

const port = Number(process.env.PORT || 3000);

const startServer = async () => {
  await connectDatabase();
  await Bouquet.sync();

  if (process.env.AUTO_SEED !== "false") {
    await seedDatabase();
  }

  app.listen(port, () => {
    console.info(`Flora API is running on port ${port}`);
  });
};

const shutdown = async () => {
  await sequelize.close();
  process.exit(0);
};

const getErrorMessage = (error) =>
  error?.original?.message ||
  error?.parent?.message ||
  error?.cause?.message ||
  error?.message ||
  String(error);

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

startServer().catch((error) => {
  console.error(`Server startup failed: ${getErrorMessage(error)}`);
  console.error(
    "Check that PostgreSQL is running, the database exists, and the .env connection settings are correct.",
  );
  process.exit(1);
});
