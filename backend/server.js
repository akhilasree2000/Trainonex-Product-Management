const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");


const userRoutes = require("./routes/userRoutes");       //connect routes for useRouter
const categoryRoutes = require("./routes/categoryRoutes");  //connect routes for categoryRouter
const subCategoryRoutes = require("./routes/subCategoryRoutes"); //connect routes for subCategoryRouter
const productRoutes = require("./routes/productRoutes"); //connect routes for productRouter
const wishlistRoutes = require("./routes/wishlistRoutes"); //connect routes for wishlistRouter

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// User Routes
app.use("/api/users", userRoutes);   //user routes for registration and login
app.use("/api/categories", categoryRoutes); //category routes for adding, getting, updating, and deleting categories
app.use("/api/subcategories", subCategoryRoutes); //subcategory routes for adding, getting, updating, and deleting subcategories
app.use("/api/products", productRoutes); //product routes for adding, getting, updating, and deleting products
app.use("/api/wishlist", wishlistRoutes); //wishlist routes for adding, getting, and removing products from wishlist

// Test API
app.get("/", (req, res) => {
  res.send(" Product Management API is running!");
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
