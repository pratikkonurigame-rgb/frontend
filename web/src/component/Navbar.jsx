
import React from "react";
import "./Navbar.css"
export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
       <h1>PK Collection</h1> <hr />
      </div>

    <div>

   
      {/* Menu */}
      <ul className="nav-links">
        <li>🏡 Home</li>
        <li>🛍️ Shop</li>
        <li>📞 Contact</li>
      </ul>

      

       </div>
    </nav>
  );
}