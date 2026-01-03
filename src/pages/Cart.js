import React from "react";

const Cart = ({ cart, setCart }) => {
  const updateQty = (id, change) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h2 className="text-center mt-10">Carrito vacío</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Carrito</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-4"
        >
          <div>
            <h3 className="font-bold">{item.name}</h3>
            <p>${item.price}</p>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => updateQty(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQty(item.id, 1)}>+</button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            className="text-red-500"
          >
            Eliminar
          </button>
        </div>
      ))}

      <h3 className="text-xl font-bold mt-6">Total: ${total.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
