const Joi = require("joi");

const categories = ["romantic", "elegant", "bright"];

const editableFields = {
  title: Joi.string().trim().min(2).max(120),
  description: Joi.string().trim().min(10).max(1000),
  price: Joi.number().positive().precision(2),
  category: Joi.string().valid(...categories),
  label: Joi.string().trim().max(40).allow(""),
  alt: Joi.string().trim().max(180),
  imageKey: Joi.string().trim().max(80).allow(null),
};

const createBouquetSchema = Joi.object({
  ...editableFields,
  title: editableFields.title.required(),
  description: editableFields.description.required(),
  price: editableFields.price.required(),
  category: editableFields.category.required(),
});

const updateBouquetSchema = Joi.object(editableFields).min(1).messages({
  "object.min": "Request body must contain at least one field",
});

const favoriteBouquetSchema = Joi.object({
  favorite: Joi.boolean().required(),
});

module.exports = {
  createBouquetSchema,
  updateBouquetSchema,
  favoriteBouquetSchema,
};
