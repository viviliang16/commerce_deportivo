// src/components/ProductCatalog.js
import React from "react";
import { useParams } from "react-router-dom";
import { productsData } from "../data/ProductData";

const ProductCatalog = ({ addToCart }) => {
  const { category } = useParams();

  // Get products for the current category
  const products = productsData[category] || [];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold capitalize mb-6">
        {category}
      </h2>

      {products.length === 0 && (
        <p className="text-gray-500">No products found.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow rounded-lg p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover rounded"
            />

            <h3 className="font-bold mt-3">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>

            <button
              onClick={() => addToCart(product)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
