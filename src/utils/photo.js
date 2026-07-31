const path = require("path");

const getPublicBaseUrl = (request) => {
  if (process.env.PUBLIC_BASE_URL) {
    return process.env.PUBLIC_BASE_URL.replace(/\/$/, "");
  }

  return `${request.protocol}://${request.get("host")}`;
};

const getPhotoUrl = (request, filename) =>
  `${getPublicBaseUrl(request)}/photos/${filename}`;

const isUploadedPhoto = (photoURL) => {
  if (!photoURL) {
    return false;
  }

  const filename = path.basename(photoURL);
  return filename.startsWith("upload-");
};

module.exports = {
  getPhotoUrl,
  isUploadedPhoto,
};
