const crypto = require("crypto");
const path = require("path");
const multer = require("multer");
const HttpError = require("../helpers/HttpError");

const tempDir = path.join(__dirname, "../../temp");
const allowedTypes = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

const storage = multer.diskStorage({
  destination: tempDir,
  filename: (request, file, callback) => {
    const extension = allowedTypes.get(file.mimetype);
    callback(null, `upload-${crypto.randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (request, file, callback) => {
    if (!allowedTypes.has(file.mimetype)) {
      callback(HttpError(400, "Only JPEG, PNG and WEBP images are allowed"));
      return;
    }

    callback(null, true);
  },
});

module.exports = upload;
