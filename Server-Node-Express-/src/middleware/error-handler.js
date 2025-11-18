/* eslint-disable no-console */
function errorHandler(err, _req, res, _next) {
  console.error(err);
  const status = err.status ?? 500;
  const message = err.message ?? 'Ocurrio un error inesperado.';
  res.status(status).json({ message });
}

module.exports = errorHandler;
