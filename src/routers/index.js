const { Router } = require("express");

const carRouter = require("./carsRouter");

const router = new Router();

router.use("/cars", carRouter);

module.exports = router;
