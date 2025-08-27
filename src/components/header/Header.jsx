import React from "react";
import "./Header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <a href="#posts">Posts</a>
          <a href="#products">Products</a>
          <a href="#users">Users</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
