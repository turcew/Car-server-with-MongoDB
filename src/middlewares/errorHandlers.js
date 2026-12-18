const { ValidationError } = require("yup");
const { Error: MongooseError } = require("mongoose");
const multer = require("multer");

module.exports.validationErrorHandler = (err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(400).send({
      errors: [
        {
          title: "Validation error",
          details: err.errors,
        },
      ],
    });
  }
  next(err);
};

module.exports.mongooseErrorHandler = (err, req, res, next) => {
  if (err instanceof MongooseError.ValidationError) {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).send({
      errors: [
        {
          title: "Mongoose validation error",
          details,
        },
      ],
    });
  }

  if (err instanceof MongooseError.CastError) {
    return res.status(400).send({
      errors: [
        {
          title: "Invalid ID format",
          details: err.message,
        },
      ],
    });
  }

  if (err.code === 11000) {
    return res.status(409).send({
      errors: [
        {
          title: "Duplicate key error",
          details: "Document with this unique field already exists",
        },
      ],
    });
  }

  next(err);
};

module.exports.multerErrorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).send({
      errors: [
        {
          title: "Upload error",
          details: err.message,
        },
      ],
    });
  }

  if (err && err.message && err.message.includes("Only image files")) {
    return res.status(400).send({
      errors: [
        {
          title: "Upload error",
          details: err.message,
        },
      ],
    });
  }

  next(err);
};

module.exports.errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return;
  }

  res.status(err?.status ?? 500).send({
    errors: [
      {
        title: err?.message ?? "Internal server error",
      },
    ],
  });
};
