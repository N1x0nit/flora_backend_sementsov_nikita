const express = require("express");
const bouquetsController = require("../controllers/bouquetsController");
const asyncHandler = require("../helpers/asyncHandler");
const validateBody = require("../middleware/validateBody");
const upload = require("../middleware/upload");
const validateId = require("../middleware/validateId");
const {
  createBouquetSchema,
  updateBouquetSchema,
  favoriteBouquetSchema,
} = require("../schemas/bouquetSchemas");

const router = express.Router();

router.param("id", validateId);

router.get("/", asyncHandler(bouquetsController.getAllBouquets));
router.get("/:id", asyncHandler(bouquetsController.getBouquetById));
router.post(
  "/",
  validateBody(createBouquetSchema),
  asyncHandler(bouquetsController.addBouquet),
);
router.put(
  "/:id",
  validateBody(updateBouquetSchema),
  asyncHandler(bouquetsController.updateBouquetById),
);
router.delete("/:id", asyncHandler(bouquetsController.removeBouquet));
router.patch(
  "/:id/favorite",
  validateBody(favoriteBouquetSchema),
  asyncHandler(bouquetsController.updateFavorite),
);
router.patch(
  "/:id/photo",
  upload.single("photo"),
  asyncHandler(bouquetsController.updatePhoto),
);

module.exports = router;
