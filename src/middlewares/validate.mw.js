const {
  CAR_VALIDATION_SCHEMA,
  CAR_PATCH_VALIDATION_SCHEMA,
  TYPE_BODY_VALIDATION_SCHEMA,
} = require("../utils/validationSchemas");

const makeValidator = (schema) => async (req, res, next) => {
  try {
    const validated = await schema.validate(req.body, { abortEarly: false });
    req.body = validated;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  validateCar: makeValidator(CAR_VALIDATION_SCHEMA),
  validatePatchCar: makeValidator(CAR_PATCH_VALIDATION_SCHEMA),
  validateType: makeValidator(TYPE_BODY_VALIDATION_SCHEMA),
};
