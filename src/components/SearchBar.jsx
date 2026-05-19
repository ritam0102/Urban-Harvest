import PropTypes from "prop-types";
import "../styles/searchbar.css";

const SearchBar = ({ value, onChange, onAddProduct }) => {
  return (
    <div className="search-bar">
      <label className="search-input-group">
        <span className="search-icon" aria-hidden="true">Find</span>
        <input
          type="text"
          placeholder="Search by product, SKU, supplier..."
          value={value}
          onChange={event => onChange(event.target.value)}
          className="search-input"
        />
      </label>
      <button className="btn-add-product" onClick={onAddProduct} type="button">
        Add product
      </button>
    </div>
  );
};

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onAddProduct: PropTypes.func.isRequired
};

export default SearchBar;
