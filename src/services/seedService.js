const Bouquet = require("../models/Bouquet");
const seedBouquets = require("../data/seedBouquets");

const seedDatabase = async ({ force = false } = {}) => {
  if (force) {
    await Bouquet.destroy({ where: {}, truncate: true, restartIdentity: true });
  }

  const count = await Bouquet.count();

  if (count === 0) {
    await Bouquet.bulkCreate(seedBouquets);
    console.info("Initial bouquets added");
  }
};

module.exports = seedDatabase;
