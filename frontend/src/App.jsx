
import { useState, useEffect } from "react";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import SubCategories from "./pages/SubCategories";
import Products from "./pages/Products";
import Wishlist from "./pages/Wishlist";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [activePage, setActivePage] = useState("Dashboard");

  const [totalProducts, setTotalProducts] = useState(0);// State for total products
  const [totalCategories, setTotalCategories] = useState(0); // State for total categories


  const [totalSubCategories, setTotalSubCategories] = useState(0);// State for total subcategories
  const [totalWishlist, setTotalWishlist] = useState(0); // State for total wishlist

  const [products, setProducts] = useState([]);  // State for products
  const [wishlistedProducts, setWishlistedProducts] = useState([]);// State for wishlisted products
  const [loading, setLoading] = useState(false);  // State for loading
  const [search, setSearch] = useState("");       // State for search

  const [selectedFilterSubCategory, setSelectedFilterSubCategory] = useState(""); // State for selected filter subcategory

  const [currentPage, setCurrentPage] = useState(1); // State for current page
  const [totalPages, setTotalPages] = useState(1);// State for total pages

  const [showForm, setShowForm] = useState(false);// State for showing the form
  const [isEditing, setIsEditing] = useState(false); //editing state for product form
  const [editProductId, setEditProductId] = useState(null);// State for editing product ID

  const [productName, setProductName] = useState(""); // State for product name input
  const [subCategories, setSubCategories] = useState([]); // State for subcategories
  const [selectedSubCategory, setSelectedSubCategory] = useState(""); // State for selected subcategory

  const [categories, setCategories] = useState([]); // State for categories
  const [selectedCategory, setSelectedCategory] = useState(""); // State for selected category

  const [categoryName, setCategoryName] = useState("");// State for category name input
  const [categoryList, setCategoryList] = useState([]); // State for category list

  const [subCategoryName, setSubCategoryName] = useState("");// State for subcategory name input
  const [subCategoryList, setSubCategoryList] = useState([]); // State for subcategory list
  const [parentCategory, setParentCategory] = useState("");  // State for selected parent category

  const [variants, setVariants] = useState([
    { ram: "", price: "", quantity: "" },
  ]);

  useEffect(() => {
    // Get total products
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://trainonex-product-management.onrender.com/api/products"
        );

        const data = await response.json();
        setTotalProducts(data.totalProducts);
        console.log("Dashboard Product Count:", data.totalProducts);
      } catch (error) {
        console.log(error);
      }
    };

    // Get total categories
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://trainonex-product-management.onrender.com/api/categories"
        );

        const data = await response.json();
        setTotalCategories(data.length);
      } catch (error) {
        console.log(error);
      }
    };

    // Get total subcategories
    const fetchSubCategoriesCount = async () => {
      try {
        const response = await fetch(
          "https://trainonex-product-management.onrender.com/api/subcategories"
        );

        const data = await response.json();

        const subCategoryData = Array.isArray(data)
          ? data
          : data.subCategories || [];

        setTotalSubCategories(subCategoryData.length);
      } catch (error) {
        console.log(error);
      }
    };


    const fetchWishlist = async () => {
      try {
        const response = await fetch(
          "https://trainonex-product-management.onrender.com/api/wishlist",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setTotalWishlist(data.products.length);
        setWishlistedProducts(data.products.map((product) => product._id)); // Store wishlisted product IDs colour
      } catch (error) {
        console.log("Error fetching wishlist:", error);
      }
    };

    fetchProducts();
    fetchCategories();
    fetchSubCategoriesCount();
    fetchWishlist();
  }, [token]);




  // Fetch products when Products page opens
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://trainonex-product-management.onrender.com/api/products?search=${search}&subCategory=${selectedFilterSubCategory}&page=${currentPage}&limit=5`
        );

        const data = await response.json();

        setProducts(data.products);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (activePage === "Products") {
      fetchAllProducts();

    }
  }, [activePage, search, selectedFilterSubCategory, currentPage]);

  useEffect(() => { // Fetch subcategories when Products page opens
    if (activePage === "Products") {
      const fetchSubCategories = async () => {
        try {
          const response = await fetch(
            "https://trainonex-product-management.onrender.com/api/subcategories"
          );

          const data = await response.json();

          setSubCategories(
            Array.isArray(data) ? data : data.subCategories || []
          );
        } catch (error) {
          console.log(error);
        }
      };

      fetchSubCategories();
    }
  }, [activePage]);

  useEffect(() => {         // modal form data fetching for categories and subcategories
    if (showForm) {
      const fetchFormData = async () => {
        try {
          const categoryRes = await fetch(
            "https://trainonex-product-management.onrender.com/api/categories"
          );
          const categoryData = await categoryRes.json();
          setCategories(categoryData);

          const subCategoryRes = await fetch(
            "https://trainonex-product-management.onrender.com/api/subcategories"
          );
          const subCategoryData = await subCategoryRes.json();

          console.log("Subcategory API:", subCategoryData);

          setSubCategories(
            Array.isArray(subCategoryData)
              ? subCategoryData
              : subCategoryData.subCategories || []
          );
        } catch (error) {
          console.log(error);
        }
      };

      fetchFormData();
    }
  }, [showForm]);

  const menuItems = [
    "Dashboard",
    "Products",
    "Categories",
    "Sub Categories",
    "Wishlist",
  ];

  // Login and Signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const endpoint = isLogin ? "login" : "signup";

      const response = await fetch(
        `https://trainonex-product-management.onrender.com/api/users/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            isLogin
              ? { email, password }
              : { name, email, password }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          isLogin ? "Invalid email or password" : data.message || "Signup failed"
        );
        return;
      }
      if (isLogin) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setMessage("Login successful!");
      } else {
        alert("Signup successful! Please login.");
        setIsLogin(true);
        setName("");
        setEmail("");
        setPassword("");
        setMessage("");
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");

    setToken("");
    setEmail("");
    setPassword("");
    setName("");
    setMessage("");
    setIsLogin(true);
    setActivePage("Dashboard");
  };
  // Fetch categories list
  const fetchCategoriesList = async () => {
    try {
      const response = await fetch("https://trainonex-product-management.onrender.com/api/categories");
      const data = await response.json();
      setCategoryList(data);
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch subcategories list
  const fetchSubCategoriesList = async () => {
    try {
      const response = await fetch(
        "https://trainonex-product-management.onrender.com/api/subcategories"
      );

      const data = await response.json();

      setSubCategoryList(
        Array.isArray(data) ? data : data.subCategories || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Add Sub Category
  const handleAddSubCategory = async () => {
    if (!subCategoryName.trim() || !parentCategory) {
      alert("Please enter sub category and select category");
      return;
    }

    try {
      const response = await fetch(
        "https://trainonex-product-management.onrender.com/api/subcategories",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: subCategoryName.trim(),
            category: parentCategory,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Sub Category adding failed");
        return;
      }

      alert("Sub Category added successfully!");
      setTotalSubCategories((prev) => prev + 1);
      setSubCategoryName("");
      setParentCategory("");
      fetchSubCategoriesList();

    } catch (error) {
      console.log(error);
    }
  };

  // Add Category
  const handleAddCategory = async () => {
    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }
    try {
      const response = await fetch("https://trainonex-product-management.onrender.com/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: categoryName.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Category adding failed");
        return;
      }

      alert("Category added successfully!");
      setCategoryName("");
      fetchCategoriesList();
      setTotalCategories((prev) => prev + 1);

    } catch (error) {
      console.log(error);
    }
  };

  // Edit Product
  const handleEditProduct = (product) => {
    setIsEditing(true);
    setEditProductId(product._id);

    setProductName(product.name);
    setSelectedSubCategory(product.subCategory?._id || product.subCategory);

    const selectedSub = subCategories.find(
      (sub) => sub._id === (product.subCategory?._id || product.subCategory)
    );

    setSelectedCategory(
      selectedSub?.category?._id || selectedSub?.category || ""
    );

    setVariants(
      product.variants.map((variant) => ({
        ram: variant.ram,
        price: variant.price,
        quantity: variant.quantity,
      }))
    );

    setShowForm(true);
  };
  // Delete Product
  const handleDeleteProduct = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `https://trainonex-product-management.onrender.com/api/products/${productId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Product deletion failed");
        return;
      }

      alert("Product deleted successfully!");

      const productRes = await fetch(
        `https://trainonex-product-management.onrender.com/api/products?search=${search}`
      );

      const productData = await productRes.json();
      setProducts(productData.products);
      setTotalProducts(productData.totalProducts);

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };
  // Add Product
  // Add / Update Product
  const handleAddProduct = async () => {
    try {
      const response = await fetch(
        isEditing
          ? `https://trainonex-product-management.onrender.com/api/products/${editProductId}`
          : "https://trainonex-product-management.onrender.com/api/products",
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: productName,
            subCategory: selectedSubCategory,
            variants: variants.map((variant) => ({
              ram: variant.ram,
              price: Number(variant.price),
              quantity: Number(variant.quantity),
            })),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Product operation failed");
        return;
      }

      alert(
        isEditing
          ? "Product updated successfully!"
          : "Product added successfully!"
      );

      setShowForm(false);
      setIsEditing(false);
      setEditProductId(null);

      setProductName("");
      setSelectedCategory("");
      setSelectedSubCategory("");
      setVariants([{ ram: "", price: "", quantity: "" }]);

      const productRes = await fetch(
        `https://trainonex-product-management.onrender.com/api/products?search=${search}`
      );

      const productData = await productRes.json();
      setProducts(productData.products);
      setTotalProducts(productData.totalProducts);

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  // Add to Wishlist
  const handleAddToWishlist = async (productId) => {
    const confirmAdd = window.confirm(
      "Are you sure you want to add this product to Wishlist?"
    );

    if (!confirmAdd) {
      return;
    }
    try {
      const response = await fetch(
        "https://trainonex-product-management.onrender.com/api/wishlist",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ productId }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Wishlist adding failed");
        return;
      }

      setWishlistedProducts((prev) => [...prev, productId]);
      setTotalWishlist((prev) => prev + 1);

      alert("Added to Wishlist!");
    } catch (error) {
      console.log(error);
    }
  };

  // Login / Signup Screen
  if (!token) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h1>Product Hub</h1>
          <h2>{isLogin ? "Login" : "Create Account"}</h2>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="m3 3 18 18" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </span>
            </div>


            <button type="submit">
              {isLogin ? "Login" : "Signup"}
            </button>
          </form>

          <p>
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span onClick={() => {
              setIsLogin(!isLogin);
              setName("");
              setEmail("");
              setPassword("");
              setMessage("");
            }}>
              {isLogin ? " Signup" : " Login"}
            </span>
          </p>

          {message && (
            <p className={
              message.includes("successful") ? "success-message" : "error-message"
            }>
              {message}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Dashboard Screen
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Product Hub</h2>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? "active" : ""}
              onClick={() => {
                setActivePage(item);

                if (item === "Categories") {
                  fetchCategoriesList();
                }

                if (item === "Sub Categories") {
                  fetchCategoriesList();
                  fetchSubCategoriesList();
                }
              }}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>{activePage}</h2>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </header>

        {activePage === "Dashboard" && (
          <Dashboard
            totalProducts={totalProducts}
            totalCategories={totalCategories}
            totalSubCategories={totalSubCategories}
            totalWishlist={totalWishlist}
          />
        )}


        {activePage === "Products" && (
          <Products
            handleAddToWishlist={handleAddToWishlist}
            wishlistedProducts={wishlistedProducts}
            products={products}
            loading={loading}
            search={search}
            setSearch={setSearch}
            selectedFilterSubCategory={selectedFilterSubCategory}
            setSelectedFilterSubCategory={setSelectedFilterSubCategory}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            showForm={showForm}
            setShowForm={setShowForm}
            setIsEditing={setIsEditing}
            isEditing={isEditing}
            handleEditProduct={handleEditProduct}
            handleDeleteProduct={handleDeleteProduct}
            editProductId={editProductId}
            productName={productName}
            setProductName={setProductName}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            subCategories={subCategories}
            selectedSubCategory={selectedSubCategory}
            setSelectedSubCategory={setSelectedSubCategory}
            variants={variants}
            setVariants={setVariants}
            handleAddProduct={handleAddProduct}
          />
        )}

        {activePage === "Categories" && (
          <Categories
            categoryName={categoryName}
            setCategoryName={setCategoryName}
            categoryList={categoryList}
            handleAddCategory={handleAddCategory}
          />
        )}

        {activePage === "Sub Categories" && (
          <SubCategories
            categories={categories}
            parentCategory={parentCategory}
            setParentCategory={setParentCategory}
            subCategoryName={subCategoryName}
            setSubCategoryName={setSubCategoryName}
            subCategoryList={subCategoryList}
            handleAddSubCategory={handleAddSubCategory}
          />
        )}
        {activePage === "Wishlist" && ( // Wishlist page (dashboad page reload while not refreshing)
          <Wishlist
            token={token}
            onWishlistRemove={(productId) => {
              setTotalWishlist((prev) => Math.max(0, prev - 1));
              setWishlistedProducts((prev) =>
                prev.filter((id) => id !== productId)
              );
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
