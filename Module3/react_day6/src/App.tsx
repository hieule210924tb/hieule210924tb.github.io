import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>🛒 Redux Classic Cart</h1>
      <ProductList />
      <hr />
      <Cart />
    </div>
  );
}
