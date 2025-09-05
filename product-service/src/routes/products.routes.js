import { Router } from "express";
import * as ProductsController from "../controllers/products.controller.js";

const router = Router();
router.get("/", ProductsController.list);
export default router;