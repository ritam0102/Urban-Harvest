import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Sidebar from "../components/Sidebar";
import {
  addProduct,
  deleteProduct,
  filteredProducts,
  setFilterStatus,
  setSearchTerm,
  updateProduct
} from "../store/slices/productsSlice";
import "../styles/products.css";

const blankProduct = {
  sku: "",
  name: "",
  category: "Vegetables",
  price: "",
  unit: "lb",
  stockLevel: 0,
  reorderPoint: 10,
  supplier: "",
  image: "https://placehold.co/600x450/EAF4EE/1F513F?text=Urban+Harvest"
};

const Products = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formProduct, setFormProduct] = useState(blankProduct);
  const dispatch = useDispatch();
  const { products, searchTerm, filterStatus } = useSelector(state => state.products);
  const filtered = useSelector(filteredProducts);

  const inventorySummary = useMemo(() => {
    return products.reduce(
      (summary, product) => {
        if (product.stock === "Available") {
          summary.available += 1;
        } else {
          summary.outOfStock += 1;
        }

        if (product.stockLevel <= product.reorderPoint) {
          summary.needsReorder += 1;
        }

        return summary;
      },
      { available: 0, outOfStock: 0, needsReorder: 0 }
    );
  }, [products]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormProduct(blankProduct);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormProduct({
      sku: product.sku,
      name: product.name,
      category: product.category,
      price: product.price,
      unit: product.unit,
      stockLevel: product.stockLevel,
      reorderPoint: product.reorderPoint,
      supplier: product.supplier,
      image: product.image
    });
    setIsModalOpen(true);
  };

  const handleFormChange = (key, value) => {
    setFormProduct(current => ({
      ...current,
      [key]: value
    }));
  };

  const normalizePrice = (value) => {
    if (value.trim().startsWith("$")) {
      return value.trim();
    }

    const amount = Number(value);
    return Number.isFinite(amount) ? `$${amount.toFixed(2)}` : value.trim();
  };

  const handleSubmitProduct = (event) => {
    event.preventDefault();

    const stockLevel = Number(formProduct.stockLevel);
    const reorderPoint = Number(formProduct.reorderPoint);
    const payload = {
      ...formProduct,
      price: normalizePrice(formProduct.price),
      stockLevel,
      reorderPoint,
      stock: stockLevel > 0 ? "Available" : "Out of Stock",
      updatedAt: "Just now"
    };

    if (editingProduct) {
      dispatch(updateProduct({ ...payload, id: editingProduct.id }));
    } else {
      dispatch(addProduct(payload));
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    const product = products.find(item => item.id === id);

    if (product && window.confirm(`Remove ${product.name} from inventory?`)) {
      dispatch(deleteProduct(id));
    }
  };

  const filterOptions = ["All", "Available", "Out of Stock"];

  return (
    <div className="products-page">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="main-content">
        <Header title="Product Management" onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="products-content">
          <section className="products-overview">
            <div>
              <p className="section-eyebrow">Inventory control</p>
              <h2>Track fresh stock before it reaches the packing bench.</h2>
            </div>
            <div className="inventory-metrics">
              <div>
                <span>{inventorySummary.available}</span>
                <p>available</p>
              </div>
              <div>
                <span>{inventorySummary.needsReorder}</span>
                <p>needs reorder</p>
              </div>
              <div>
                <span>{inventorySummary.outOfStock}</span>
                <p>out of stock</p>
              </div>
            </div>
          </section>

          <SearchBar
            value={searchTerm}
            onChange={term => dispatch(setSearchTerm(term))}
            onAddProduct={handleOpenAdd}
          />

          <div className="filter-buttons" role="group" aria-label="Filter products by status">
            {filterOptions.map(option => (
              <button
                key={option}
                className={`filter-btn ${filterStatus === option ? "active" : ""}`}
                onClick={() => dispatch(setFilterStatus(option))}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="products-grid">
              {filtered.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>No products found. Adjust the search or clear the current filter.</p>
            </div>
          )}
        </main>
      </div>

      {isModalOpen && (
        <div className="modal-backdrop" role="presentation">
          <form className="product-modal" onSubmit={handleSubmitProduct} role="dialog" aria-modal="true" aria-labelledby="product-form-title">
            <div className="modal-header">
              <div>
                <p className="section-eyebrow">{editingProduct ? "Edit product" : "New product"}</p>
                <h2 id="product-form-title">{editingProduct ? editingProduct.name : "Add inventory item"}</h2>
              </div>
              <button type="button" className="modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close product form">
                Close
              </button>
            </div>

            <div className="modal-grid">
              <label>
                Product name
                <input value={formProduct.name} onChange={event => handleFormChange("name", event.target.value)} required />
              </label>
              <label>
                SKU
                <input value={formProduct.sku} onChange={event => handleFormChange("sku", event.target.value)} required />
              </label>
              <label>
                Category
                <select value={formProduct.category} onChange={event => handleFormChange("category", event.target.value)}>
                  <option>Vegetables</option>
                  <option>Greens</option>
                  <option>Fruits</option>
                  <option>Herbs</option>
                  <option>Dairy</option>
                </select>
              </label>
              <label>
                Price
                <input value={formProduct.price} onChange={event => handleFormChange("price", event.target.value)} placeholder="4.99" required />
              </label>
              <label>
                Unit
                <input value={formProduct.unit} onChange={event => handleFormChange("unit", event.target.value)} required />
              </label>
              <label>
                Supplier
                <input value={formProduct.supplier} onChange={event => handleFormChange("supplier", event.target.value)} required />
              </label>
              <label>
                Stock on hand
                <input
                  type="number"
                  min="0"
                  value={formProduct.stockLevel}
                  onChange={event => handleFormChange("stockLevel", event.target.value)}
                  required
                />
              </label>
              <label>
                Reorder point
                <input
                  type="number"
                  min="0"
                  value={formProduct.reorderPoint}
                  onChange={event => handleFormChange("reorderPoint", event.target.value)}
                  required
                />
              </label>
              <label className="modal-wide">
                Image URL
                <input value={formProduct.image} onChange={event => handleFormChange("image", event.target.value)} />
              </label>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn-primary">{editingProduct ? "Save changes" : "Add product"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Products;
