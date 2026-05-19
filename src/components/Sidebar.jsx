import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";
import { logout } from "../store/slices/authSlice";
import "../styles/sidebar.css";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const dispatch = useDispatch();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "DB" },
    { name: "Products", path: "/products", icon: "PR" },
    { name: "Orders", path: "/orders", icon: "OR" },
    { name: "Settings", path: "/settings", icon: "ST" }
  ];

  return (
    <>
      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Primary navigation">
        <div className="sidebar-header">
          <span className="sidebar-logo">UH</span>
          <div>
            <h2>Urban Harvest</h2>
            <p>Market operations</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              onClick={() => {
                if (isOpen) {
                  toggleSidebar();
                }
              }}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span className="nav-text">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={() => dispatch(logout())} type="button">
            Logout
          </button>
        </div>
      </aside>

      {isOpen && <button className="sidebar-overlay" onClick={toggleSidebar} aria-label="Close navigation menu" />}
    </>
  );
};

Sidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  toggleSidebar: PropTypes.func.isRequired
};

export default Sidebar;
