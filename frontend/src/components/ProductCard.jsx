import React from "react";
import { Link } from "react-router-dom";
export default function ProductCard({ p }) {
  return (
    <div className="card shadow-md hover:shadow-blue-300 hover:scale-[1.02] transition-all duration-200 rounded-lg">
      <div className="thumb">
        {p.image ? (
          <img
            src={
              p.image?.startsWith("http")
                ? p.image
                : `http://localhost:5000/${p.image}`
            }
            alt={p.name || p.title}
            className="w-full h-48 object-cover rounded-md"
          />
        ) : (
          <div className="noimg text-gray-500 text-sm text-center py-10">
            No Image
          </div>
        )}
      </div>

      <div className="card-body">
        <h3 className="title">{p.title}</h3>
        <p className="price">${p.price?.toFixed(2)}</p>
        <div className="actions">
          <Link to={`/product/${p._id}`} className="btn">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
