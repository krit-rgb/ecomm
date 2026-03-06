import * as service from "../services/categoryService.js";

export const createCategory = async (req, res) => {
  const category = await service.createCategory(req.body);
  res.json(category);
};

export const getCategories = async (req, res) => {
  const categories = await service.getCategories();
  res.json(categories);
};