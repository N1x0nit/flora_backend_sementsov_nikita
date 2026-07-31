require("dotenv").config();
const { connectDatabase, sequelize } = require("../config/database");
const Bouquet = require("../models/Bouquet");
const seedDatabase = require("../services/seedService");

const run = async () => {
  await connectDatabase();
  await Bouquet.sync();
  await seedDatabase({ force: true });
  await sequelize.close();
};

run().catch((error) => {
  console.error("Database seeding failed:", error.message);
  process.exit(1);
});
