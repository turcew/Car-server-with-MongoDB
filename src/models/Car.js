const mongoose = require("mongoose");

const { Schema } = mongoose;

const carsSchema = new Schema(
  {
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
      maxlength: 50,
    },
    model: {
      type: String,
      required: [true, "Model is required"],
      trim: true,
      maxlength: 50,
    },
    year: {
      type: Number,
      required: [true, "Year is required"],
      min: [1886, "Year must be >= 1886"],
      max: [3000, "Year must be <= 3000"],
    },
    color: {
      type: String,
      required: [true, "Color is required"],
      trim: true,
      maxlength: 30,
    },
    engine_type: {
      type: String,
      required: [true, "Engine type is required"],
      trim: true,
      enum: {
        values: [
          "бензин",
          "дизель",
          "гібрид",
          "електро",
          "газ",
          "gasoline",
          "diesel",
          "hybrid",
          "electric",
        ],
        message: "This is not a valid engine type",
      },
    },
    bodywork_type: {
      type: String,
      required: [true, "Bodywork type is required"],
      trim: true,
      maxlength: 40,
    },
    gear_type: {
      type: String,
      required: [true, "Gear type is required"],
      trim: true,
      enum: {
        values: ["механіка", "автомат", "manual", "automatic", "CVT"],
        message: "This is not a valid gear type",
      },
    },
    new: {
      type: Boolean,
      required: [true, "New status is required"],
    },
    logo: {
      type: String,
      required: [true, "Logo is required"],
      trim: true,
    },
    typeId: {
      type: Schema.Types.ObjectId,
      ref: "Type",
      required: [true, "typeId is required"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

carsSchema.index({ brand: 1 });
carsSchema.index({ color: 1 });
carsSchema.index({ year: 1 });
carsSchema.index({ typeId: 1 });

const Car = mongoose.model("Car", carsSchema);

module.exports = Car;
