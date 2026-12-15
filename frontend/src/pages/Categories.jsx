
function Categories({
  categoryName,
  setCategoryName,
  categoryList,
  handleAddCategory,
}) {
  return (
    <section className="content">
      <h1>Category Management</h1>
      <p>Manage all your categories here.</p>

      <div className="product-toolbar">
        <input
          type="text"
          placeholder="Enter category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />

        <button type="button" onClick={handleAddCategory}>
          + Add Category
        </button>
      </div>

      <div className="product-table">
        <table>
          <thead>
            <tr>
              <th>Category Name</th>
            </tr>
          </thead>

          <tbody>
            {categoryList.map((category) => (
              <tr key={category._id}>
                <td>{category.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Categories;
