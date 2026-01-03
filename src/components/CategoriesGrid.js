// src/components/CategoriesGrid.js
import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Clothing", key: "clothing", emoji: "👕" },
  { name: "Pants", key: "pants", emoji: "👖" },
  { name: "Accessories", key: "accessories", emoji: "🧢" },
  { name: "Bottles", key: "bottles", emoji: "🥤" },
];

const CategoriesGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Featured Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => navigate(`/catalog/${cat.key}`)}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow cursor-pointer"
          >
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">{cat.emoji}</span>
            </div>

            <h3 className="text-center font-semibold text-gray-800">
              {cat.name}
            </h3>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoriesGrid;
