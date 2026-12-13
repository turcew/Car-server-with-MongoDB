const mongoose = require("mongoose");

const { TYPE_VALIDATION_SCHEMA } = require("../utils/validationSchemas");

const { Schema } = mongoose;

const typeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: (value) => TYPE_VALIDATION_SCHEMA.isValidSync(value),
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Type = mongoose.model("Type", typeSchema);

module.exports = Type;
