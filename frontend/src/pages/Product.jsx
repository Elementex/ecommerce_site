import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();
  useEffect(() => {
    API.get(`/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch(() => {});
  }, [id]);
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exist = cart.find((i) => i.product === product._id);
    if (exist) {
      exist.qty = Math.min(product.countInStock, exist.qty + qty);
    } else {
      cart.push({
        product: product._id,
        title: product.title,
        price: product.price,
        qty,
      });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };
  if (!product) return <div>Loading...</div>;
  return (
    <div className="product-detail-card">
      <div className="left">
        {product.image ? (
          <img
            src={
              product.image.startsWith("http")
                ? product.image
                : `http://localhost:5000/${product.image}`
            }
            alt={product.title}
          />
        ) : (
          <div className="noimg">No Image</div>
        )}
      </div>

      <div className="product-info">
        <h2>{product.title}</h2>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <p>In stock: {product.countInStock}</p>
        <div className="row">
          <input
            type="number"
            min="1"
            max={product.countInStock}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
          <button className="btn" onClick={addToCart}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
