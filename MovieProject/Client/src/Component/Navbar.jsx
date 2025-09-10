import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav
      style={{
        width: "100%",
        padding: "10px 10%",
        backgroundColor: "whitesmoke",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <div style={{ fontSize: "24px", fontWeight: "bold", color: "#e63946" }}>
          Movies
        </div>

        {/* Navigation Links */}
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "30px",
            margin: 0,
            padding: 0,
            fontSize: "16px",
            fontWeight: "500",
          }}
        >
          <li>
            <Link to="/" style={{ textDecoration: "none", color: "#333" }}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/add-movie" style={{ textDecoration: "none", color: "#333" }}>
              Add Movie
            </Link>
          </li>
          <li>
            <Link to="/movies" style={{ textDecoration: "none", color: "#333" }}>
              All Movie
            </Link>
          </li>
          <li>
            <Link to="/login" style={{ textDecoration: "none", color: "#333" }}>
              Login
            </Link>
          </li>
          <li>
            <Link to="/register" style={{ textDecoration: "none", color: "#333" }}>
              Register
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
