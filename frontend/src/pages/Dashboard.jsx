
function Dashboard({
  totalProducts,
  totalCategories,
  totalSubCategories,
  totalWishlist,
}) {
  return (
    <section className="content">
      <h1>Welcome to Product Hub</h1>
      <p>Manage your products, categories and wishlist.</p>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <h1>{Number(totalProducts)}</h1>
        </div>

        <div className="stat-card">
          <h3>Categories</h3>
          <h1>{totalCategories}</h1>
        </div>

        <div className="stat-card">
          <h3>Subcategories</h3>
          <h1>{totalSubCategories}</h1>
        </div>

        <div className="stat-card">
          <h3>Wishlist</h3>
          <h1>{totalWishlist}</h1>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
