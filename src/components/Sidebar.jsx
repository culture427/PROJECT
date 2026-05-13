import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">

      <h2 className="sidebar-title">🚴 Bike Store</h2>

      <NavLink to="/products" className="nav-link">Products</NavLink>
      <NavLink to="/addproduct" className="nav-link">Add Product</NavLink>

      <NavLink to="/cart" className="nav-link">Cart</NavLink>

      <NavLink to="/about" className="nav-link">About Us</NavLink>

      <NavLink to="/signin" className="nav-link">Login</NavLink>
      <NavLink to="/signup" className="nav-link">Signup</NavLink>

    </div>
  );
};

export default Sidebar;