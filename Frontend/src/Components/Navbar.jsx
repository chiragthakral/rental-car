import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="simple-navbar">
      <Link to="/" className="logo">Rent</Link>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/Cars" className="nav-item">Cars</Link>
      </div>

      <Link to="/Order">
        <button className="order-btn">Order</button>
      </Link>
    </nav>
  );
}
