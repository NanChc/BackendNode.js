// Se ejecuta cuando ninguna ruta coincidió con la petición
export const notFound = (req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    message: `No existe la ruta ${req.method} ${req.originalUrl}`,
  });
};
