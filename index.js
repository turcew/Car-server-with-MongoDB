require("dotenv").config();
const express = require("express");

const dbMongo = require("./src/models");
const { cars, types } = require("./src/constants");

const { Car, Type } = dbMongo;

const app = express();

app.use(express.json());

const createTypes = async () => {
  await Type.insertMany(types);
};

// createTypes();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server has been started on port ${PORT}`));
