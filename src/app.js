require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");

const {
  validationErrorHandler,
  mongooseErrorHandler,
  multerErrorHandler,
  errorHandler,
} = require("./middlewares/errorHandlers");

const router = require("./routers");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.resolve("public", "uploads")));

app.use("/api", router);

app.use(
  multerErrorHandler,
  validationErrorHandler,
  mongooseErrorHandler,
  errorHandler,
);

module.exports = app;
