import PropTypes from "prop-types";
import "../styles/productcard.css";

const fallbackImage = "https://placehold.co/600x450/EAF4EE/1F513F?text=Urban+Harvest";

const ProductCard = ({ product, onEdit, onDelete }) => {
  const isAvailable = product.stock === "Available";
  const isLowStock = product.stockLevel <= product.reorderPoint;
  const stockRatio = Math.min(100, Math.round((product.stockLevel / Math.max(product.reorderPoint * 3, 1)) * 100));

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image || fallbackImage}
          alt={product.name}
          onError={event => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <span className={`stock-badge ${!isAvailable ? "out-of-stock" : isLowStock ? "low-stock" : "available"}`}>
          {isAvailable ? (isLowStock ? "Low stock" : "Available") : "Out of stock"}
        </span>
      </div>
      <div className="product-info">
        <div className="product-title-row">
          <div>
            <p className="product-sku">{product.sku}</p>
            <h3>{product.name}</h3>
          </div>
          <p className="price">{product.price}<span>/{product.unit}</span></p>
        </div>

        <dl className="product-meta">
          <div>
            <dt>Category</dt>
            <dd>{product.category}</dd>
          </div>
          <div>
            <dt>Supplier</dt>
            <dd>{product.supplier}</dd>
          </div>
        </dl>

        <div className="stock-meter" aria-label={`${product.stockLevel} units in stock`}>
          <div className="stock-meter-header">
            <span>{product.stockLevel} on hand</span>
            <span>Reorder at {product.reorderPoint}</span>
          </div>
          <div className="stock-meter-track">
            <span style={{ width: `${stockRatio}%` }} className={isLowStock ? "low" : ""} />
          </div>
        </div>

        <p className="updated-at">Updated {product.updatedAt}</p>

        <div className="product-actions">
          <button className="btn-edit" onClick={() => onEdit(product)} type="button">Edit</button>
          <button className="btn-delete" onClick={() => onDelete(product.id)} type="button">Remove</button>
        </div>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    sku: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
    unit: PropTypes.string.isRequired,
    stock: PropTypes.string.isRequired,
    stockLevel: PropTypes.number.isRequired,
    reorderPoint: PropTypes.number.isRequired,
    supplier: PropTypes.string.isRequired,
    updatedAt: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default ProductCard;
