import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Posts from "./components/posts/Posts";
import Products from "./components/products/Products";
import Users from "./components/users/Users";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Posts />
        <Products />
        <Users />
      </main>
      <Footer />
    </>
  );
};

export default App;
