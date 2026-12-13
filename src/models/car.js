const mongoose = require("mongoose");

const { Schema } = mongoose;

const carsSchema = new Schema(
  {
    brand: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
      min: 0,
      max: 3000,
    },
    color: {
      type: String,
      required: true,
    },
    engine_type: {
      type: String,
      required: true,
    },
    bodywork_type: {
      type: String,
      required: true,
    },
    gear_type: {
      type: String,
      required: true,
    },
    new: {
      type: Boolean,
      required: true,
    },
    logo: {
      type: String,
      required: true,
    },
    typeId: Schema.Types.ObjectId,
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Car = mongoose.model("Car", carsSchema);

module.exports = Car;
