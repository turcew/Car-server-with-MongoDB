require("dotenv").config();

const mongoose = require("mongoose");
const path = require("path");

const config = require("../src/config/mongoConfig")[
  process.env.NODE_ENV || "development"
];
const { Car, Type } = require("../src/models");
const { cars, types, carTypeMap } = require("./seedData");

async function seed() {
  try {
    await mongoose.connect(
      `mongodb://${config.host}:${config.port}/${config.dbName}`,
    );
    console.log("Connected to MongoDB for seeding");

    await Car.deleteMany({});
    await Type.deleteMany({});
    console.log("Cleared existing data");

    const createdTypes = await Type.insertMany(types);
    console.log(`Inserted ${createdTypes.length} types`);

    const typeByName = {};
    createdTypes.forEach((t) => {
      typeByName[t.name] = t._id;
    });

    const carsWithTypes = cars.map((car, index) => ({
      ...car,
      typeId: typeByName[carTypeMap[index]],
    }));

    const createdCars = await Car.insertMany(carsWithTypes);
    console.log(`Inserted ${createdCars.length} cars`);

    console.log("\n--- Types ---");
    createdTypes.forEach((t) => console.log(`  ${t._id}  ${t.name}`));

    console.log("\nSeeding completed successfully");
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
