import { Router } from "express";
import StorageController from "@modules/Storage/Controllers/StorageController";

const storageRouter = Router();
const storageController = new StorageController();

// 🔹 LISTAR
storageRouter.get("/", async (req, res, next) => {
  try {
    await storageController.index(req, res, next);
  } catch (err) {
    next(err);
  }
});

// 🔹 BUSCAR POR ID
storageRouter.get("/:id", async (req, res, next) => {
  try {
    await storageController.show(req, res, next);
  } catch (err) {
    next(err);
  }
});

// 🔹 CRIAR
storageRouter.post("/", async (req, res, next) => {
  try {
    await storageController.create(req, res, next);
  } catch (err) {
    next(err);
  }
});

// 🔹 ATUALIZAR
storageRouter.put("/:id", async (req, res, next) => {
  try {
    await storageController.update(req, res, next);
  } catch (err) {
    next(err);
  }
});

// 🔹 DELETAR
storageRouter.delete("/:id", async (req, res, next) => {
  try {
    await storageController.delete(req, res, next);
  } catch (err) {
    next(err);
  }
});

export default storageRouter;