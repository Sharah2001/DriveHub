import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#003366",
    padding: "10px 20px",
    width:"100%",
  };

  const logoStyle = {
    color: "white",
    fontSize: "20px",
  };

  const ulStyle = {
    listStyle: "none",
    display: "flex",
    gap: "15px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
  };

  return (
    <nav style={navStyle}>
      <h2 style={logoStyle}>DriveHub</h2>
      <ul style={ulStyle}>
        <li><Link to="/" style={linkStyle}>Home</Link></li>
        <li><Link to="/about" style={linkStyle}>About Us</Link></li>
        <li><Link to="/packages" style={linkStyle}>Packages</Link></li>
        <li><Link to="/contact" style={linkStyle}>Contact Us</Link></li>
        <li><Link to="/cart" style={linkStyle}>Cart</Link></li>
        <li><Link to="/login" style={linkStyle}>Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
