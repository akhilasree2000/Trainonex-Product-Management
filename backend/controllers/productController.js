
const Product = require("../models/Product");
const SubCategory = require("../models/SubCategory");

// Add Product
const addProduct = async (req, res) => {
  try {
    const { name, subCategory, variants } = req.body;

    // Check whether SubCategory exists
    const existingSubCategory = await SubCategory.findById(subCategory);

    if (!existingSubCategory) {
      return res.status(404).json({
        message: "SubCategory not found",
      });
    }

    // Create Product
    const product = await Product.create({
      name,
      subCategory,
      variants,
    });

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Products

 // Get Products with Search, Filter and Pagination
const getProducts = async (req, res) => {
  try {
    const { search, subCategory, page = 1, limit = 5 } = req.query;

    // Search by Product Name
    let filter = {};

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by SubCategory
    if (subCategory) {
      filter.subCategory = subCategory;
    }

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(filter)
      .populate("subCategory", "name category")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalProducts = await Product.countDocuments(filter);

    res.status(200).json({
      totalProducts,
      currentPage: Number(page),
      totalPages: Math.ceil(totalProducts / Number(limit)),
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Update Product
const updateProduct = async (req, res) => {
  try {
    const { name, subCategory, variants } = req.body;

    if (subCategory) {
      const existingSubCategory = await SubCategory.findById(subCategory);

      if (!existingSubCategory) {
        return res.status(404).json({
          message: "SubCategory not found",
        });
      }
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, subCategory, variants },
      { new: true, runValidators: true }
    ).populate("subCategory", "name category");

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};
