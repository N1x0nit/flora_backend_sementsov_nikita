const fs = require("fs/promises");
const path = require("path");
const gravatar = require("gravatar");
const HttpError = require("../helpers/HttpError");
const bouquetsService = require("../services/bouquetsService");
const { getPhotoUrl, isUploadedPhoto } = require("../utils/photo");

const photosDir = path.join(__dirname, "../../public/photos");

const getAllBouquets = async (request, response) => {
  const bouquets = await bouquetsService.listBouquets();
  response.status(200).json(bouquets);
};

const getBouquetById = async (request, response) => {
  const bouquet = await bouquetsService.findBouquetById(request.params.id);

  if (!bouquet) {
    throw HttpError(404, "Not found");
  }

  response.status(200).json(bouquet);
};

const addBouquet = async (request, response) => {
  const gravatarEmail = `${Date.now()}-${request.body.title}@flora.local`;
  const photoURL = gravatar.url(
    gravatarEmail,
    { s: "600", d: "identicon", r: "g" },
    true,
  );

  const bouquet = await bouquetsService.createBouquet({
    ...request.body,
    label: request.body.label || "",
    alt: request.body.alt || request.body.title,
    photoURL,
    favorite: false,
  });

  response.status(201).json(bouquet);
};

const updateBouquetById = async (request, response) => {
  const bouquet = await bouquetsService.updateBouquet(
    request.params.id,
    request.body,
  );

  if (!bouquet) {
    throw HttpError(404, "Not found");
  }

  response.status(200).json(bouquet);
};

const removeBouquet = async (request, response) => {
  const bouquet = await bouquetsService.deleteBouquet(request.params.id);

  if (!bouquet) {
    throw HttpError(404, "Not found");
  }

  response.status(200).json(bouquet);
};

const updateFavorite = async (request, response) => {
  const bouquet = await bouquetsService.updateBouquet(request.params.id, {
    favorite: request.body.favorite,
  });

  if (!bouquet) {
    throw HttpError(404, "Not found");
  }

  response.status(200).json(bouquet);
};

const updatePhoto = async (request, response) => {
  if (!request.file) {
    throw HttpError(400, 'The "photo" file is required');
  }

  const bouquet = await bouquetsService.findBouquetById(request.params.id);

  if (!bouquet) {
    await fs.unlink(request.file.path).catch(() => undefined);
    throw HttpError(404, "Not found");
  }

  const destination = path.join(photosDir, request.file.filename);
  await fs.rename(request.file.path, destination);

  const previousPhotoURL = bouquet.photoURL;
  const photoURL = getPhotoUrl(request, request.file.filename);
  await bouquet.update({ photoURL, imageKey: null });

  if (isUploadedPhoto(previousPhotoURL)) {
    const previousPath = path.join(photosDir, path.basename(previousPhotoURL));
    await fs.unlink(previousPath).catch(() => undefined);
  }

  response.status(200).json(bouquet);
};

module.exports = {
  getAllBouquets,
  getBouquetById,
  addBouquet,
  updateBouquetById,
  removeBouquet,
  updateFavorite,
  updatePhoto,
};
