const { Router } = require("express");

const carCtrl = require("../controllers/car.controllers");
const { paginate } = require("../middlewares");
const { validateCar, validatePatchCar } = require("../middlewares/validate.mw");
const { uploadLogo } = require("../middlewares/upload.mw");

const carRouter = new Router();

carRouter
  .route("/")
  .get(paginate, carCtrl.getAllCars)
  .post(uploadLogo.single("logo"), validateCar, carCtrl.addCar);

carRouter.route("/year").get(carCtrl.getOldCars);

carRouter.route("/aggregation/by-type").get(carCtrl.getCarsWithTypeAggregation);

carRouter.route("/type/:typeName").get(carCtrl.getCarsByTypeName);

carRouter.route("/brand/:brand").get(carCtrl.getCarsByBrand);

carRouter.route("/color/:color").get(carCtrl.getCarsByColor);

carRouter
  .route("/:id")
  .get(carCtrl.getCarById)
  .put(uploadLogo.single("logo"), validateCar, carCtrl.updateCar)
  .patch(uploadLogo.single("logo"), validatePatchCar, carCtrl.patchCar)
  .delete(carCtrl.deleteCar);

module.exports = carRouter;
