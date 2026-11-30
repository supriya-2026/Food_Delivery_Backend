
import React, { useState } from "react";
import "./ManageProducts.css";

function ManageProducts() {
  const [products, setProducts] = useState([
    {
      _id: 1,
      name: "Veg Burger",
      category: "Burger",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
    },
    {
      _id: 2,
      name: "Cheese Pizza",
      category: "Pizza",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
    },
    {
      _id: 3,
      name: "French Fries",
      category: "Snacks",
      price: 90,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: ""
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = [
    "Burger",
    "Pizza",
    "Snacks",
    "Biryani",
    "Drinks",
    "Desserts"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      image: ""
    });
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.price ||
      !formData.image.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    if (Number(formData.price) <= 0) {
      alert("Price must be greater than zero");
      return;
    }

    if (editId !== null) {
      setProducts((prev) =>
        prev.map((product) =>
          product._id === editId
            ? {
                ...formData,
                _id: editId,
                price: Number(formData.price)
              }
            : product
        )
      );
      alert("Product updated successfully!");
    } else {
      const newProduct = {
        ...formData,
        _id: Date.now(),
        price: Number(formData.price)
      };

      setProducts((prev) => [...prev, newProduct]);
      alert("Product added successfully!");
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image
    });

    setEditId(product._id);

    document.querySelector(".product-form-card")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );

      if (editId === id) resetForm();

      alert("Product deleted successfully!");
    }
  };

  const filteredProducts = products.filter((product) => {
    const searchMatch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      categoryFilter === "All" ||
      product.category === categoryFilter;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="manage-products">

      {/* Page Heading */}
      <div className="product-heading">
        <div>
          <span className="product-subtitle">INVENTORY MANAGEMENT</span>
          <h2>Manage Products</h2>
          <p>Manage your food menu, prices and product details.</p>
        </div>

        <div className="total-products-card">
          <div className="total-icon">🍔</div>
          <div>
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>
        </div>
      </div>

      {/* Product Form */}
      <div className="product-form-card">
        <div className="form-title">
          <div>
            <h3>{editId !== null ? "Edit Product" : "Add New Product"}</h3>
            <p>
              {editId !== null
                ? "Update your food product details"
                : "Add a new item to your food menu"}
            </p>
          </div>
          <span className="form-icon">＋</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="product-form-grid">

            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Veg Burger"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                placeholder="Enter product price"
                min="1"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Food Image URL</label>
              <input
                type="url"
                name="image"
                placeholder="Paste image URL"
                value={formData.image}
                onChange={handleChange}
              />
            </div>

          </div>

          {formData.image.trim() && (
            <div className="image-preview">
              <img
                src={formData.image}
                alt="Food preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span>Image Preview</span>
            </div>
          )}

          <div className="form-buttons">
            <button type="submit" className="add-product-btn">
              {editId !== null ? "✓ Update Product" : "+ Add Product"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Product List */}
      <div className="product-list-section">

        <div className="product-list-heading">
          <div>
            <h3>All Products</h3>
            <p>View and manage your available food items</p>
          </div>

          <div className="product-count">
            Showing {filteredProducts.length} of {products.length}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="product-filters">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Product Cards */}
        <div className="product-cards-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="food-product-card" key={product._id}>

                <div className="food-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/400x250?text=Food+Image";
                    }}
                  />
                  <span className="food-category">
                    {product.category}
                  </span>
                </div>

                <div className="food-product-details">
                  <h4>{product.name}</h4>

                  <div className="food-price-row">
                    <span>Product Price</span>
                    <strong>₹{product.price}</strong>
                  </div>

                  <div className="food-card-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      ✎ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(product._id)}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="no-products">
              <span>🍽️</span>
              <h3>No Products Found</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default ManageProducts;
