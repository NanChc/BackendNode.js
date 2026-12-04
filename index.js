import "dotenv/config";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import { notFound } from "./src/middlewares/notFound.middleware.js";
import { errorHandler } from "./src/middlewares/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// 404 para rutas no definidas (debe ir después de todas las rutas)
app.use(notFound);

// Manejo global de errores (debe ir al final)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
