
const SubCategory = require("../models/SubCategory");
const Category = require("../models/Category");

// Add SubCategory
const addSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;

    const existingCategory = await Category.findById(category);

    if (!existingCategory) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const existingSubCategory = await SubCategory.findOne({
      name,
      category,
    });

    if (existingSubCategory) {
      return res.status(400).json({
        message: "SubCategory already exists",
      });
    }

    const subCategory = await SubCategory.create({
      name,
      category,
    });

    res.status(201).json({
      message: "SubCategory added successfully",
      subCategory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All SubCategories
const getSubCategories = async (req, res) => {
  try {
    const subCategories = await SubCategory.find()
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(subCategories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update SubCategory
const updateSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;

    if (category) {
      const existingCategory = await Category.findById(category);

      if (!existingCategory) {
        return res.status(404).json({
          message: "Category not found",
        });
      }
    }

    const subCategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      { name, ...(category && { category }) },
      { new: true, runValidators: true }
    ).populate("category", "name");

    if (!subCategory) {
      return res.status(404).json({
        message: "SubCategory not found",
      });
    }

    res.status(200).json({
      message: "SubCategory updated successfully",
      subCategory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete SubCategory
const deleteSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.findByIdAndDelete(req.params.id);

    if (!subCategory) {
      return res.status(404).json({
        message: "SubCategory not found",
      });
    }

    res.status(200).json({
      message: "SubCategory deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addSubCategory,
  getSubCategories,
  updateSubCategory,
  deleteSubCategory,
};
