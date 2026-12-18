const { PAGINATION_SCHEMA } = require("../utils/validationSchemas");

module.exports.paginate = async (req, res, next) => {
  const { page, result } = req.query;

  const defaultPagination = {
    limit: 5,
    offset: 0,
  };

  const limit = Number(result) || 5;
  const pageNum = Number(page) || 1;

  const pagination = {
    limit,
    offset: (pageNum - 1) * limit,
  };

  try {
    if (await PAGINATION_SCHEMA.isValid(pagination)) {
      req.pagination = pagination;
    } else {
      req.pagination = defaultPagination;
    }
    next();
  } catch (error) {
    console.log(error.message);
    next(error);
  }
};
