import { Router } from "express";

import { UserController } from "../Controllers/UserController";

const userRoutes = Router();

const controller = new UserController();

userRoutes.post("/", controller.create);

userRoutes.get("/", controller.list);

userRoutes.get("/:id", controller.show);

userRoutes.put("/:id", controller.update);

userRoutes.delete("/:id", controller.delete);

export default userRoutes;