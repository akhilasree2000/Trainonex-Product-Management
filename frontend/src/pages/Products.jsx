
function Products({
    handleAddToWishlist,
    wishlistedProducts,
    products,
    loading,
    search,
    setSearch,
    selectedFilterSubCategory,
    setSelectedFilterSubCategory,
    currentPage,
    setCurrentPage,
    totalPages,
    showForm,
    setShowForm,
    setIsEditing,
    isEditing,
    handleEditProduct,
    handleDeleteProduct,
    productName,
    setProductName,
    categories,
    selectedCategory,
    setSelectedCategory,
    subCategories,
    selectedSubCategory,
    setSelectedSubCategory,
    variants,
    setVariants,
    handleAddProduct,
}) {
    return (
        <section className="content">
            <h1>Product Management</h1>
            <p>Manage all your products here.</p>

            <div className="product-toolbar">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                />
                <select
                    value={selectedFilterSubCategory}
                    onChange={(e) => {
                        setSelectedFilterSubCategory(e.target.value);
                        setCurrentPage(1);
                    }}
                >
                    <option value="">All Subcategories</option>
                    {subCategories.map((sub) => (
                        <option key={sub._id} value={sub._id}>
                            {sub.name}
                        </option>
                    ))}
                </select>
                <button
                    onClick={() => {
                        setIsEditing(false);
                        setShowForm(true);
                    }}
                >
                    + Add Product
                </button>
            </div>

            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>

                        <label>Product Name</label>
                        <input
                            type="text"
                            placeholder="Enter product name"
                            value={productName}
                            onChange={(e) => setProductName(e.target.value)}
                        />

                        <label>Category</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => {
                                setSelectedCategory(e.target.value);
                                setSelectedSubCategory("");
                            }}
                        >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option key={category._id} value={category._id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        <label>Sub Category</label>
                        <select
                            value={selectedSubCategory}
                            onChange={(e) => setSelectedSubCategory(e.target.value)}
                        >
                            <option value="">Select Sub Category</option>
                            {subCategories
                                .filter(
                                    (sub) =>
                                        String(sub.category?._id || sub.category) ===
                                        selectedCategory
                                )
                                .map((sub) => (
                                    <option key={sub._id} value={sub._id}>
                                        {sub.name}
                                    </option>
                                ))}
                        </select>

                        <h3>Product Variants</h3>

                        {/* <label>
                            {categories.find((cat) => cat._id === selectedCategory)?.name ===
                                "Electronics"
                                ? "RAM"
                                : "Size / Type"}
                        </label> */}

                        {variants.map((variant, index) => (
                            <div className="variant-box" key={index}>
                                <h4>Variant {index + 1}</h4>

                                <input
                                    placeholder={
                                        categories.find((cat) => cat._id === selectedCategory)
                                            ?.name === "Electronics"
                                            ? "RAM (e.g. 8GB)"
                                            : "Enter size or type"
                                    }
                                    value={variant.ram}
                                    onChange={(e) => {
                                        const updated = [...variants];
                                        updated[index] = {
                                            ...updated[index],
                                            ram: e.target.value,
                                        };
                                        setVariants(updated);
                                    }}
                                />

                                <input
                                    type="number"
                                    placeholder="Price"
                                    value={variant.price}
                                    onChange={(e) => {
                                        const updated = [...variants];
                                        updated[index] = {
                                            ...updated[index],
                                            price: e.target.value,
                                        };
                                        setVariants(updated);
                                    }}
                                />

                                <input
                                    type="number"
                                    placeholder="Quantity"
                                    value={variant.quantity}
                                    onChange={(e) => {
                                        const updated = [...variants];
                                        updated[index] = {
                                            ...updated[index],
                                            quantity: e.target.value,
                                        };
                                        setVariants(updated);
                                    }}
                                />

                                {variants.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setVariants(variants.filter((_, i) => i !== index))
                                        }
                                    >
                                        Remove Variant
                                    </button>
                                )}
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={() =>
                                setVariants([
                                    ...variants,
                                    { ram: "", price: "", quantity: "" },
                                ])
                            }
                        >
                            + Add Variant
                        </button>

                        <button
                            className="save-product-btn"
                            type="button"
                            onClick={handleAddProduct}
                        >
                            {isEditing ? "Update Product" : "Add Product"}
                        </button>

                        <button
                            className="cancel-btn"
                            type="button"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {loading ? (
                <p>Loading products...</p>
            ) : products.length === 0 ? (
                <p>No products found.</p>
            ) : (
                <div className="product-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Sub Category</th>
                                <th>RAM</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) =>
                                product.variants.map((variant, index) => (
                                    <tr key={`${product._id}-${index}`}>
                                        <td>{index === 0 ? product.name : ""}</td>
                                        <td>{index === 0 ? product.subCategory?.name : ""}</td>
                                        <td>{variant.ram}</td>
                                        <td>₹{variant.price}</td>
                                        <td>{variant.quantity}</td>
                                        <td>
                                            {index === 0 && (
                                                <>
                                                    <button
                                                        className="edit-btn"
                                                        onClick={() => handleEditProduct(product)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="remove-btn"
                                                        onClick={() => handleDeleteProduct(product._id)}
                                                    >
                                                        Delete
                                                    </button>

                                                    <button
                                                        className={
                                                            wishlistedProducts.includes(product._id)
                                                                ? "wishlisted-btn"
                                                                : "wishlist-btn"
                                                        }
                                                        onClick={() => handleAddToWishlist(product._id)}
                                                    >
                                                        {wishlistedProducts.includes(product._id)
                                                            ? "♥ Wishlisted"
                                                            : "♡ Add to Wishlist"}
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {currentPage} of {totalPages}
                </span>

                <button
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    Next
                </button>
            </div>
        </section>
    );
}

export default Products;
