import React, { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    API.get("/products")

      .then((r) => {
        console.log("Fetched products:", r.data);
        setProducts(r.data);
      })
      .catch(() => setProducts([]));
  }, []);
  return (
    <div>
      <h1 className="page-title">Products</h1>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p._id} p={p} />
        ))}
      </div>
    </div>
  );
}
