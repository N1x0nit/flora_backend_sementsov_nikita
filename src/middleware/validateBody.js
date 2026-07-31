const HttpError = require("../helpers/HttpError");

const validateBody = (schema) => (request, response, next) => {
  const { error, value } = schema.validate(request.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((detail) => detail.message).join(", ");
    return next(HttpError(400, message));
  }

  request.body = value;
  next();
};

module.exports = validateBody;
