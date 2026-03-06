import Category from "../models/Category.js";

export const createCategory = (data) => {
  return Category.create(data);
};

export const getCategories = () => {
  return Category.find().populate("subcategories");
};

export const findCategoryById = (id) => {
  return Category.findById(id);
};