const HttpError = require("../helpers/HttpError");

const validateId = (request, response, next, id) => {
  if (!/^\d+$/.test(id) || Number(id) < 1) {
    next(HttpError(404, "Not found"));
    return;
  }

  next();
};

module.exports = validateId;
