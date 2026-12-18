const createError = require("http-errors");
const path = require("path");

const { Car, Type } = require("../models");

class CarController {
  async getAllCars(req, res, next) {
    try {
      const { limit, offset } = req.pagination;
      const total = await Car.countDocuments();
      const cars = await Car.find({})
        .populate("typeId", "name")
        .sort({ model: 1 })
        .limit(limit)
        .skip(offset);

      res.status(200).json({
        total,
        limit,
        offset,
        data: cars,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  async getCarById(req, res, next) {
    try {
      const { id } = req.params;
      const car = await Car.findById(id).populate("typeId", "name");

      if (!car) {
        return next(createError(404, "Car has not been found"));
      }

      res.status(200).json(car);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getCarsByBrand(req, res, next) {
    try {
      const { brand } = req.params;
      const cars = await Car.find({
        brand: { $regex: new RegExp(`^${brand}$`, "i") },
      }).populate("typeId", "name");

      if (!cars.length) {
        return next(createError(404, `Cars with brand "${brand}" not found`));
      }

      res.status(200).json(cars);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getCarsByColor(req, res, next) {
    try {
      const { color } = req.params;
      const cars = await Car.find({
        color: { $regex: new RegExp(`^${color}$`, "i") },
      }).populate("typeId", "name");

      if (!cars.length) {
        return next(createError(404, `Cars with color "${color}" not found`));
      }

      res.status(200).json(cars);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getOldCars(req, res, next) {
    try {
      const { year } = req.query;
      const maxYear = year ? Number(year) : 2020;

      const oldCars = await Car.find({
        year: { $lte: maxYear },
      })
        .populate("typeId", "name")
        .sort({ year: 1 });

      if (!oldCars.length) {
        return next(createError(404, "Old cars have not been found"));
      }

      res.status(200).json(oldCars);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getCarsWithTypeAggregation(req, res, next) {
    try {
      const result = await Car.aggregate([
        {
          $lookup: {
            from: "types",
            localField: "typeId",
            foreignField: "_id",
            as: "type",
          },
        },
        { $unwind: { path: "$type", preserveNullAndEmptyArrays: true } },
        {
          $group: {
            _id: "$type.name",
            count: { $sum: 1 },
            cars: {
              $push: {
                brand: "$brand",
                model: "$model",
                year: "$year",
                color: "$color",
              },
            },
          },
        },
        {
          $project: {
            _id: 0,
            type: "$_id",
            count: 1,
            cars: 1,
          },
        },
        { $sort: { count: -1 } },
      ]);

      res.status(200).json(result);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getCarsByTypeName(req, res, next) {
    try {
      const { typeName } = req.params;

      const type = await Type.findOne({
        name: { $regex: new RegExp(`^${typeName}$`, "i") },
      });

      if (!type) {
        return next(createError(404, `Type "${typeName}" not found`));
      }

      const cars = await Car.find({ typeId: type._id }).populate(
        "typeId",
        "name",
      );

      res.status(200).json({
        type: type.name,
        count: cars.length,
        data: cars,
      });
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async addCar(req, res, next) {
    try {
      const { body } = req;

      if (req.file) {
        body.logo = path.join("uploads", req.file.filename).replace(/\\/g, "/");
      }

      if (!body.logo) {
        return next(createError(400, "Logo is required (file or path)"));
      }

      const typeExists = await Type.findById(body.typeId);
      if (!typeExists) {
        return next(createError(400, "typeId does not reference an existing type"));
      }

      const createdCar = new Car(body);
      const savedCar = await createdCar.save();
      const populated = await Car.findById(savedCar._id).populate(
        "typeId",
        "name",
      );

      res.status(201).json(populated);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async updateCar(req, res, next) {
    try {
      const { id } = req.params;
      const { body } = req;

      if (req.file) {
        body.logo = path.join("uploads", req.file.filename).replace(/\\/g, "/");
      }

      if (body.typeId) {
        const typeExists = await Type.findById(body.typeId);
        if (!typeExists) {
          return next(
            createError(400, "typeId does not reference an existing type"),
          );
        }
      }

      const updatedCar = await Car.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true,
      }).populate("typeId", "name");

      if (!updatedCar) {
        return next(createError(404, "Car has not been found"));
      }

      res.status(200).json(updatedCar);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async patchCar(req, res, next) {
    try {
      const { id } = req.params;
      const { body } = req;

      if (req.file) {
        body.logo = path.join("uploads", req.file.filename).replace(/\\/g, "/");
      }

      if (body.typeId) {
        const typeExists = await Type.findById(body.typeId);
        if (!typeExists) {
          return next(
            createError(400, "typeId does not reference an existing type"),
          );
        }
      }

      const updatedCar = await Car.findByIdAndUpdate(
        id,
        { $set: body },
        { new: true, runValidators: true },
      ).populate("typeId", "name");

      if (!updatedCar) {
        return next(createError(404, "Car has not been found"));
      }

      res.status(200).json(updatedCar);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async deleteCar(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await Car.findByIdAndDelete(id);

      if (!deleted) {
        return next(createError(404, "Car has not been found"));
      }

      res.status(200).json({
        message: "Car deleted successfully",
        deleted,
      });
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }
}

module.exports = new CarController();
