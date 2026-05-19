import { useSelector } from "react-redux";
import PropTypes from "prop-types";
import "../styles/header.css";

const Header = ({ title, onMenuToggle }) => {
  const { user } = useSelector(state => state.auth);

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuToggle} aria-label="Open navigation menu">
          Menu
        </button>
        <div>
          <p className="header-kicker">Urban Harvest Admin</p>
          <h1 className="page-title">{title}</h1>
        </div>
      </div>

      <div className="header-right">
        <label className="search-box">
          <span aria-hidden="true">Search</span>
          <input type="text" placeholder="Search orders, products..." />
        </label>
        <button className="notification-btn" aria-label="View delivery alerts" type="button">
          Alerts
          <span aria-hidden="true">2</span>
        </button>
        <div className="user-avatar" title={user?.name || "Admin User"}>
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "Admin User")}&background=2D6A4F&color=fff`}
            alt=""
          />
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  title: PropTypes.string.isRequired,
  onMenuToggle: PropTypes.func.isRequired
};

export default Header;
