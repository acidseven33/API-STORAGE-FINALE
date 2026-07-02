import "reflect-metadata";
import "express-async-errors";

import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { errors } from "celebrate";

import storageRoutes from "@modules/Storage/routes";
import userRoutes from "@modules/User/routes";
import boxRoutes from "@modules/Box/routes";

import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";

const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use(storageRoutes);
app.use(userRoutes);
app.use(boxRoutes);

// Celebrate
app.use(errors());

// Erros
app.use(
  (
    error: Error,
    request: Request,
    response: Response,
    next: NextFunction,
  ) => {
    if (error instanceof AppError) {
      return response.status(error.statusCode).json({
        status: "error",
        message: error.message,
      });
    }

    console.error(error);

    return response.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Data Source initialized");

    app.listen(3333, () => {
      console.log("🚀 Server started on port 3333!");
    });
  })
  .catch((err) => {
    console.error("❌ Error during Data Source initialization", err);
  });

export default app;