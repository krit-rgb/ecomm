import express from "express";
import * as controller from "../controllers/productController.js";

const router = express.Router();

router.post("/", controller.createProduct);

router.get("/", controller.getProducts);

export default router;