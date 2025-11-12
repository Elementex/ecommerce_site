import React, { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Admin() {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    price: 0,
    description: "",
    countInStock: 1,
    image: "",
  });

  useEffect(() => {
    API.get("/products")
      .then((r) => setProducts(r.data))
      .catch(() => setProducts([]));
  }, []);

  const create = async () => {
    try {
      await API.post("/admin/products", {
        ...form,
        price: parseFloat(form.price) || 0,
        countInStock: parseInt(form.countInStock) || 0,
      });
      const r = await API.get("/products");
      setProducts(r.data);
      setForm({
        title: "",
        price: "",
        description: "",
        countInStock: "",
        image: "",
      });
    } catch (err) {
      alert("Admin only");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete product?")) return;
    try {
      await API.delete("/admin/products/" + id);
      setProducts(products.filter((p) => p._id !== id));
    } catch {
      alert("Admin only");
    }
  };

  if (!user || !user.isAdmin) return <div>Admin access required</div>;

  return (
    <div>
      <h1 className="page-title">Admin — Products</h1>
      <div className="admin-form">
        <label>
          Title
          <input
            placeholder="Enter product title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </label>

        <label>
          Price ($)
          <input
            type="text"
            placeholder="Enter price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
        </label>

        <label>
          Count In Stock
          <input
            type="text"
            placeholder="Enter quantity"
            value={form.countInStock}
            onChange={(e) => setForm({ ...form, countInStock: e.target.value })}
          />
        </label>

        <label>
          Image URL
          <input
            placeholder="https://example.com/image.jpg"
            value={form.image || ""}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
        </label>

        <label style={{ gridColumn: "span 2" }}>
          Description
          <textarea
            placeholder="Enter product description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          ></textarea>
        </label>

        <button className="btn" onClick={create}>
          Create
        </button>
      </div>

      <div className="grid">
        {products.map((p) => (
          <div key={p._id} className="admin-row">
            <div>
              {p.title} - ${p.price.toFixed(2)}
            </div>
            <div>
              <button className="btn-link" onClick={() => remove(p._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
