import express from "express";
import * as controller from "../controllers/categoryController.js";

const router = express.Router();

router.post("/", controller.createCategory);

router.get("/", controller.getCategories);

export default router;