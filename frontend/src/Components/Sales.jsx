import React, { useState } from "react";
import api from "../Apis/api";

const Sales = ({ products, updatedProducts }) => {
  const [quantity, setQuantity] = useState("");
  const [productId, setProductId] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState(null);

  console.log("productId", productId);
  async function handleCheckout() {
    try {
      const response = await api.post("/sales/checkout", {
        productId,
        quantity: Number(quantity),
        discount: Number(discount) || 0,
      });

      setResult(response.data);
      setDiscount("");
      setQuantity("");
      setProductId("");
      updatedProducts();
    } catch (error) {
      alert(error.response.data.message || error?.message);
    }
  }

  return (
    <div style={{ border: "2px solid white", width: "400px", padding: "50px" }}>
      <h2>Sales Checkout</h2>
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
      <input
        type="number"
        placeholder="Discount"
        value={discount}
        min={0}
        onChange={(e) => setDiscount(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleCheckout}>Checkout</button>
      {result && (
        <div>
          <h2>Checkout Result</h2>
          <p>Final Price:{result.finalPrice.toFixed(2)}</p>
          <p>Updated Stock:{result.updatedStock}</p>
        </div>
      )}
    </div>
  );
};

export default Sales;
