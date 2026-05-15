import logger from "../utils/logger.js";


const handleDuplicateFieldsDB = (err) => {
  const value = Object.values(err.keyValue)[0];
  const message = `Duplicate field value: "${value}". Please use another value!`;
  return { message, statusCode: 400 };
};


const handleValidationErrorDB = (err) => {
  const errors = Object.values(err.errors).map((el) => el.message);
  const message = `Invalid input data. ${errors.join(". ")}`;
  return { message, statusCode: 400 };
};

export const globalErrorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;
  error.status = err.status || "error";

  
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.path,
  });

  
  if (err.code === 11000) {
    const handled = handleDuplicateFieldsDB(err);
    error.message = handled.message;
    error.statusCode = handled.statusCode;
    error.isOperational = true;
  }
  if (err.name === "ValidationError") {
    const handled = handleValidationErrorDB(err);
    error.message = handled.message;
    error.statusCode = handled.statusCode;
    error.isOperational = true;
  }

  const nodeEnv = process.env.NODE_ENV;
  const isDev = nodeEnv === "development";

  
  if (isDev) {
    res.status(error.statusCode).json({
      status: error.status,
      message: error.message,
      stack: err.stack,
      error: err,
    });
    return;
  }

  const statusCode = error.isOperational ? error.statusCode : 500;
  res.status(statusCode).json({
    status: "error",
    message: error.isOperational ? error.message : "Something went wrong",
  });
};
