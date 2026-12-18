const yup = require("yup");

module.exports.TYPE_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .min(2, "Type name must be at least 2 characters")
  .max(50, "Type name must be at most 50 characters")
  .required("Type name is required");

// Coerce string -> number/boolean for multipart/form-data
const yearSchema = yup
  .number()
  .transform((value, originalValue) => {
    if (originalValue === "" || originalValue === null || originalValue === undefined) {
      return undefined;
    }
    const n = Number(originalValue);
    return Number.isNaN(n) ? originalValue : n;
  })
  .integer()
  .min(1886, "Year must be >= 1886")
  .max(new Date().getFullYear() + 2, "Year is too far in the future");

const booleanSchema = yup.boolean().transform((value, originalValue) => {
  if (typeof originalValue === "string") {
    const v = originalValue.toLowerCase().trim();
    if (v === "true" || v === "1") return true;
    if (v === "false" || v === "0") return false;
  }
  return value;
});

module.exports.CAR_VALIDATION_SCHEMA = yup.object().shape({
  brand: yup.string().trim().min(1).max(50).required("Brand is required"),
  model: yup.string().trim().min(1).max(50).required("Model is required"),
  year: yearSchema.required("Year is required"),
  color: yup.string().trim().min(1).max(30).required("Color is required"),
  engine_type: yup
    .string()
    .trim()
    .oneOf(
      [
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
      "Invalid engine type",
    )
    .required("Engine type is required"),
  bodywork_type: yup
    .string()
    .trim()
    .min(1)
    .max(40)
    .required("Bodywork type is required"),
  gear_type: yup
    .string()
    .trim()
    .oneOf(
      ["механіка", "автомат", "manual", "automatic", "CVT"],
      "Invalid gear type",
    )
    .required("Gear type is required"),
  new: booleanSchema.required("New status is required"),
  logo: yup.string().trim(),
  typeId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Invalid typeId format")
    .required("typeId is required"),
});

module.exports.CAR_PATCH_VALIDATION_SCHEMA = yup.object().shape({
  brand: yup.string().trim().min(1).max(50),
  model: yup.string().trim().min(1).max(50),
  year: yearSchema,
  color: yup.string().trim().min(1).max(30),
  engine_type: yup
    .string()
    .trim()
    .oneOf([
      "бензин",
      "дизель",
      "гібрид",
      "електро",
      "газ",
      "gasoline",
      "diesel",
      "hybrid",
      "electric",
    ]),
  bodywork_type: yup.string().trim().min(1).max(40),
  gear_type: yup
    .string()
    .trim()
    .oneOf(["механіка", "автомат", "manual", "automatic", "CVT"]),
  new: booleanSchema,
  logo: yup.string().trim(),
  typeId: yup.string().matches(/^[0-9a-fA-F]{24}$/, "Invalid typeId format"),
});

module.exports.TYPE_BODY_VALIDATION_SCHEMA = yup.object().shape({
  name: yup
    .string()
    .trim()
    .min(2)
    .max(50)
    .required("Type name is required"),
});

module.exports.PAGINATION_SCHEMA = yup.object().shape({
  limit: yup.number().min(1).max(100).required(),
  offset: yup.number().min(0).required(),
});
