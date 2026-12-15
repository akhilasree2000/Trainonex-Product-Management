
const express = require("express");
const router = express.Router();

const {
  addSubCategory,
  getSubCategories,
  updateSubCategory,
  deleteSubCategory,
} = require("../controllers/subCategoryController");

// Add SubCategory
router.post("/", addSubCategory);

// Get All SubCategories
router.get("/", getSubCategories);

// Update SubCategory
router.put("/:id", updateSubCategory);

// Delete SubCategory
router.delete("/:id", deleteSubCategory);

module.exports = router;
