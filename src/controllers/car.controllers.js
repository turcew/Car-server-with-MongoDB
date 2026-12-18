const createError = require("http-errors");

const { Car } = require("../models");

class CarController {
  async getAllCars(req, res, next) {
    try {
      const { limit, offset } = req.pagination;
      const cars = await Car.find(
        {},
        {
          brand: 1,
          model: 1,
          year: 1,
          color: 1,
          engine_type: 1,
          _id: 0,
        },
      )
        .sort({ model: 1 })
        .limit(limit)
        .skip(offset);
      if (cars) {
        console.log(`Cars are: ${JSON.stringify(cars, null, 2)}`);
        res.status(200).json(cars);
      } else {
        console.log("Any cars have not been found");
        next(createError(404, "Any cars have not been found"));
      }
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  async getCarById(req, res, next) {
    try {
      const { id } = req.params;
      const car = await Car.findById(
        id,
        "model brand year color engine_type -_id",
      );
      if (car) {
        console.log(`Car is: ${JSON.stringify(car, null, 2)}`);
        res.status(200).json(car);
      } else {
        console.log("Car have not been found");
        next(createError(404, "Car have not been found"));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getOldCars(req, res, next) {
    try {
      const { year } = req.query;
      console.log(year);
      const oldCars = await Car.find(
        {
          year: { $lte: year ?? 2020 },
        },
        "model brand year color engine_type -_id",
      );
      if (oldCars.length > 0) {
        console.log(`Old cars are: ${JSON.stringify(oldCars, null, 2)}`);
        res.status(200).json(oldCars);
      } else {
        console.log("Old cars have not been found");
        next(createError(404, "Old cars have not been found"));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async addCar(req, res, next) {
    try {
      const { body } = req;
      const createdCar = new Car(body);
      const savedCar = await createdCar.save();
      if (savedCar) {
        console.log("Save successfuly");
        res.status(200).json(savedCar);
      } else {
        console.log("Cannot create car");
        next(createError(404, "Cannot create car"));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }
}

module.exports = new CarController();
