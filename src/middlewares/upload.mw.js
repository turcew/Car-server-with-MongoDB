const path = require("path");
const fs = require("fs");

const multer = require("multer");

const { uploadsPath } = require("../config/staticConfig");

if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const MIME_TYPE_REGEXP = /^image\/(jpeg|jpg|png|gif|webp)$/;
  if (MIME_TYPE_REGEXP.test(file.mimetype)) {
    return cb(null, true);
  }
  cb(new Error("Only image files (jpeg, png, gif, webp) are allowed"), false);
};

module.exports.uploadLogo = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});
