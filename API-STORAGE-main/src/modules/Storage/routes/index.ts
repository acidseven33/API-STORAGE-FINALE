import { Router } from "express";
import storageRoutes from "./storage.routes";

const routes = Router();

// 🔹 Rota base (teste da API)
routes.get("/", (request, response) => {
  return response.json({ message: "Hello Dev!" });
});

// 🔹 Rotas de Storage
routes.use("/storages", storageRoutes);

export default routes;