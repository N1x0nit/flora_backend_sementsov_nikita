const multer = require("multer");
const { ValidationError } = require("sequelize");

const notFoundHandler = (request, response) => {
  response.status(404).json({ message: "Route not found" });
};

const errorHandler = (error, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "Image size must not exceed 5 MB"
        : error.message;
    response.status(400).json({ message });
    return;
  }

  if (error instanceof ValidationError) {
    const message = error.errors.map((item) => item.message).join(", ");
    response.status(400).json({ message });
    return;
  }

  const status = error.status || 500;
  const message = status === 500 ? "Internal server error" : error.message;

  if (status === 500) {
    console.error(error);
  }

  response.status(status).json({ message });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
