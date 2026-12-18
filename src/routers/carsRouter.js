const { Router } = require("express");

const carCtrl = require("../controllers/car.controllers");

const {
  paginate: { paginate },
} = require("../middlewares");

const carRouter = new Router();

carRouter.route("/").get(paginate, carCtrl.getAllCars).post(carCtrl.addCar);

carRouter.route("/year").get(carCtrl.getOldCars);

carRouter.route("/:id").get(carCtrl.getCarById);

module.exports = carRouter;
