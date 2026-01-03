// src/pages/Producto.js
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { productsData } from "../data/ProductData";

const Producto = ({ addToCart }) => {
  const { category } = useParams();
  const [search, setSearch] = useState("");

  const products = productsData[category] || [];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4 capitalize">{category}</h2>

      <input
        type="text"
        placeholder="Buscar producto..."
        className="border p-2 mb-6 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded shadow p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover mb-4"
            />
            <h3 className="font-bold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>

            <button
              onClick={() => addToCart(product)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
