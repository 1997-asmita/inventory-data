import { useEffect, useState } from "react";
// import "./App.css";
import Dashboard from "./Components/Dashboard";
import Purchase from "./Components/Purchase";
import Sales from "./Components/Sales";
import api from "./Apis/api";

function App() {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    const response = await api.get("/products");

    setProducts(response.data.data);
  }
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <div style={{ margin: "30px" }}>
        <h2 style={{ marginBottom: "30px" }}>Inventory Dashboard</h2>
        <hr />
        <Dashboard products={products} />
        <div style={{ display: "flex", gap: "20px", margin: "10px" }}>
          <Purchase products={products} updatedProducts={getProducts} />
          <Sales products={products} updatedProducts={getProducts} />
        </div>
      </div>
    </>
  );
}
export default App;
