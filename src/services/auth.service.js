import jwt from "jsonwebtoken";
import { HttpError } from "../utils/HttpError.js";

export const AuthService = {
  login(email, password) {
    if (!email || !password) {
      throw new HttpError(400, "Debés enviar 'email' y 'password' en el body");
    }

    // Credenciales válidas definidas en el .env
    const validEmail = process.env.AUTH_EMAIL;
    const validPassword = process.env.AUTH_PASSWORD;

    if (email !== validEmail || password !== validPassword) {
      throw new HttpError(401, "Credenciales inválidas");
    }

    const expiresIn = process.env.JWT_EXPIRES_IN || "1h";
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn });

    return { token, type: "Bearer", expiresIn };
  },
};
