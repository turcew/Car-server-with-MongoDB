const { Router } = require("express");

const typeCtrl = require("../controllers/type.controllers");
const { validateType } = require("../middlewares/validate.mw");

const typeRouter = new Router();

typeRouter
  .route("/")
  .get(typeCtrl.getAllTypes)
  .post(validateType, typeCtrl.addType);

typeRouter.route("/:id/cars").get(typeCtrl.getTypeWithCars);

typeRouter
  .route("/:id")
  .get(typeCtrl.getTypeById)
  .put(validateType, typeCtrl.updateType)
  .delete(typeCtrl.deleteType);

module.exports = typeRouter;
