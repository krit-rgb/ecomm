import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  subcategories: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category"
    }
  ],

  products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    }
  ]
});

const Category = mongoose.model("Category", categorySchema);

export default Category;