import jwt from "jsonwebtoken";
import { HttpError } from "../utils/HttpError.js";

// Protege rutas: exige el header  Authorization: Bearer <token>
export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;

  // 401: no se envió token o el formato es incorrecto
  if (!header || !header.startsWith("Bearer ")) {
    return next(new HttpError(401, "Token no proporcionado. Usá el header 'Authorization: Bearer <token>'"));
  }

  const token = header.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    // 403: se envió un token pero es inválido o está vencido
    next(new HttpError(403, "Token inválido o expirado"));
  }
};
