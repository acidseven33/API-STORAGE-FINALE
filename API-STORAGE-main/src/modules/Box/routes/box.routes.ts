import { Router } from "express";

import { BoxController } from "../Controllers/BoxController";

const boxRoutes = Router();

const controller = new BoxController();

boxRoutes.post("/", controller.create);

boxRoutes.get("/", controller.list);

boxRoutes.get("/:id", controller.show);

boxRoutes.put("/:id", controller.update);

boxRoutes.delete("/:id", controller.delete);

export default boxRoutes;