const Bouquet = require("../models/Bouquet");

const listBouquets = async () =>
  Bouquet.findAll({
    order: [["id", "ASC"]],
  });

const findBouquetById = async (id) => Bouquet.findByPk(id);

const createBouquet = async (payload) => Bouquet.create(payload);

const updateBouquet = async (id, payload) => {
  const bouquet = await findBouquetById(id);

  if (!bouquet) {
    return null;
  }

  return bouquet.update(payload);
};

const deleteBouquet = async (id) => {
  const bouquet = await findBouquetById(id);

  if (!bouquet) {
    return null;
  }

  await bouquet.destroy();
  return bouquet;
};

module.exports = {
  listBouquets,
  findBouquetById,
  createBouquet,
  updateBouquet,
  deleteBouquet,
};
