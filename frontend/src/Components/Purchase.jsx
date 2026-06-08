import React, { useState } from "react";
import api from "../Apis/api";

const Purchase = ({ products, updatedProducts }) => {
  const [quantity, setQuantity] = useState("");
  const [productId, setProductId] = useState("");

  async function handlePurchase() {
    try {
      if (!productId) {
        alert("Please select a product");
        return;
      }

      if (!quantity || Number(quantity) <= 0) {
        alert("Please enter a valid quantity");
        return;
      }
      const response = await api.post("/purchase", {
        productId,
        quantity: Number(quantity),
      });

      // alert(response.data.message);
      updatedProducts();
      setQuantity("");
      setProductId("");
    } catch (error) {
      console.log("error in purchase:", error);
      alert(error?.response?.data?.message || error?.message);
    }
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
