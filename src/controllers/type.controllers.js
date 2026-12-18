const createError = require("http-errors");

const { Type, Car } = require("../models");

class TypeController {
  async getAllTypes(req, res, next) {
    try {
      const types = await Type.find({}).sort({ name: 1 });
      res.status(200).json(types);
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  async getTypeById(req, res, next) {
    try {
      const { id } = req.params;
      const type = await Type.findById(id);

      if (!type) {
        return next(createError(404, "Type has not been found"));
      }

      res.status(200).json(type);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async getTypeWithCars(req, res, next) {
    try {
      const { id } = req.params;
      const type = await Type.findById(id);

      if (!type) {
        return next(createError(404, "Type has not been found"));
      }

      const cars = await Car.find({ typeId: id }).select(
        "brand model year color engine_type bodywork_type",
      );

      res.status(200).json({
        type,
        carsCount: cars.length,
        cars,
      });
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async addType(req, res, next) {
    try {
      const { body } = req;
      const created = new Type(body);
      const saved = await created.save();
      res.status(201).json(saved);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async updateType(req, res, next) {
    try {
      const { id } = req.params;
      const { body } = req;

      const updated = await Type.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true,
      });

      if (!updated) {
        return next(createError(404, "Type has not been found"));
      }

      res.status(200).json(updated);
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async deleteType(req, res, next) {
    try {
      const { id } = req.params;

      const carsCount = await Car.countDocuments({ typeId: id });
      if (carsCount > 0) {
        return next(
          createError(
            400,
            `Cannot delete type: ${carsCount} car(s) still reference it`,
          ),
        );
      }

      const deleted = await Type.findByIdAndDelete(id);

      if (!deleted) {
        return next(createError(404, "Type has not been found"));
      }

      res.status(200).json({
        message: "Type deleted successfully",
        deleted,
      });
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }
}

module.exports = new TypeController();
