import React, { useEffect, useState } from "react";
import api from "../Apis/api";

const Sales = ({ products, updatedProducts }) => {
  const [quantity, setQuantity] = useState("");
  const [productId, setProductId] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!productId || !quantity) return;

    const timer = setTimeout(() => {
      handleCheckout();
    }, 2000);

    return () => clearTimeout(timer);
  }, [productId, quantity, discount]);

  async function handleCheckout() {
    try {
      if (!productId) {
        alert("Please select a product");
        return;
      }

      if (!quantity || Number(quantity) <= 0) {
        alert("Please enter a valid quantity");
        return;
      }

      if (discount !== "" && Number(discount) < 0) {
        alert("Discount cannot be negative");
        return;
      }
      const response = await api.post("/sales/checkout", {
        productId,
        quantity: Number(quantity),
        discount: Number(discount) || 0,
      });

      console.log("response:", response);
      setResult(response.data);
      // alert(response.data.message);
      setDiscount("");
      setQuantity("");
      setProductId("");
      updatedProducts();
    } catch (error) {
      console.log("error in checkout:", error);
      alert(error?.response?.data?.message || error?.message);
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
      <br />
      <br />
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
