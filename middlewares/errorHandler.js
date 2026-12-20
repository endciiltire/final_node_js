const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode >= 400 ? res.statusCode : 500;

  if (err.name === 'CastError') statusCode = 400;
  if (err.code === 11000) statusCode = 409;
  if (err.name === 'ValidationError') statusCode = 400;
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') statusCode = 401;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export default errorHandler;
