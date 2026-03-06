import * as repo from "../repositories/categoryRepository.js";

export const createCategory = async (data) => {
  const category = await repo.createCategory(data);

  if (data.parent) {
    const parent = await repo.findCategoryById(data.parent);

    parent.subcategories.push(category._id);

    await parent.save();
  }

  return category;
};

export const getCategories = () => {
  return repo.getCategories();
};