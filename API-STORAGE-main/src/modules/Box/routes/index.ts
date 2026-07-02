import { Router } from "express";

import boxRoutes from "./box.routes";

const routes = Router();

routes.use("/boxes", boxRoutes);

export default routes;