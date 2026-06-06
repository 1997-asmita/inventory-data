import React, { useState } from "react";
import api from "../Apis/api";

const Purchase = ({ products, updatedProducts }) => {
  const [quantity, setQuantity] = useState("");
  const [productId, setProductId] = useState("");

  async function handlePurchase() {
    await api.post("/purchase", { productId, quantity: Number(quantity) });
    updatedProducts();
    setQuantity("");
  }

  return (
    <div style={{ border: "2px solid white", width: "400px", padding: "50px" }}>
      <h2>Purchase</h2>
      <select value={productId} onChange={(e) => setProductId(e.target.value)}>
        <option>Select Product</option>
        {products.map((product) => (
          <option key={product.id} value={product.id}>
            {product.name}
          </option>
        ))}
      </select>
      <br />
      <br />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        min={0}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handlePurchase}>Purchase</button>
    </div>
  );
};

export default Purchase;
