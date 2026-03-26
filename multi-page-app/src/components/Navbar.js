import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav style={{ marginBottom: "20px" }}>
    <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
    <Link to="/about">About</Link>
  </nav>
);

export default Navbar;