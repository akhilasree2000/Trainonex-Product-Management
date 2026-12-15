
function SubCategories({
  categories,
  parentCategory,
  setParentCategory,
  subCategoryName,
  setSubCategoryName,
  subCategoryList,
  handleAddSubCategory,
}) {
  return (
    <section className="content">
      <h1>Sub Category Management</h1>
      <p>Manage all your sub categories here.</p>

      <div className="product-toolbar">
        <select
          value={parentCategory}
          onChange={(e) => setParentCategory(e.target.value)}
        >
          <option value="">Select Category</option>

          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Enter sub category name"
          value={subCategoryName}
          onChange={(e) => setSubCategoryName(e.target.value)}
        />

        <button onClick={handleAddSubCategory}>
          + Add Sub Category
        </button>
      </div>

      <div className="product-table">
        <table>
          <thead>
            <tr>
              <th>Sub Category</th>
              <th>Parent Category</th>
            </tr>
          </thead>

          <tbody>
            {subCategoryList.map((sub) => (
              <tr key={sub._id}>
                <td>{sub.name}</td>
                <td>{sub.category?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default SubCategories;
