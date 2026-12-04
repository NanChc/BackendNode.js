// Middleware global de errores (siempre con 4 parámetros)
export const errorHandler = (err, req, res, next) => {
  // body-parser marca los JSON mal formados con status 400
  const status = err.status || err.statusCode || 500;

  if (status >= 500) console.error(err);

  let message = err.message;
  if (err.type === "entity.parse.failed") {
    message = "El body de la petición no es un JSON válido";
  } else if (status >= 500 && err.name !== "HttpError") {
    message = "Error interno del servidor";
  }

  res.status(status).json({ error: message });
};
