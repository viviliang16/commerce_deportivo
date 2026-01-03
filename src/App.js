// src/App.js
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import CategoriesGrid from "./components/CategoriesGrid";
import ProductCatalog from "./components/ProductCatalog";
import Login from "./pages/Login";
import Cart from "./pages/Cart";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cart, setCart] = useState([]);

  // 👉 lógica de carrito REAL
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <BrowserRouter>
      <Navbar
        isLoggedIn={isLoggedIn}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Carousel />
              <CategoriesGrid />
            </>
          }
        />

        <Route
          path="/catalog/:category"
          element={<ProductCatalog addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart} />}
        />

        <Route
          path="/login"
          element={<Login onLogin={() => setIsLoggedIn(true)} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
