import React, { useEffect, useState } from "react";
import "./Products.scss";
import axios from "axios";

const Products = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonbek.uz/api/products")
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="products" className="products">
      <div className="container">
        <h2 className="title">Products</h2>

        {error && <div className="error">{error?.message}</div>}
        {loading && <div className="loading">Loading...</div>}

        <div className="products-wrapper">
          {data &&
            data.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-card__image">
                  <img src={product.image} alt="" />
                </div>
                <div className="product-card__content">
                  <h3>{product.name}</h3>
                  <p className="product__price">${product.price}</p>

                  {product.description && (
                    <p className="product__desc">{product.description}</p>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
