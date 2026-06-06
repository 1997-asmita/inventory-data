import { useEffect, useState } from "react";
import "./App.css";
import Dashboard from "./Components/Dashboard";
import Purchase from "./Components/Purchase";
import Sales from "./Components/Sales";
import api from "./Apis/api";

function App() {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    const response = await api.get("/products");

    console.log("response:", response);

    setProducts(response.data.data);
  }
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <div style={{ margin: "20px" }}>
        <h2>Inventory Dashboard</h2>
        <Dashboard products={products} />
        <Purchase products={products} updatedProducts={getProducts} />
        <Sales products={products} updatedProducts={getProducts} />
      </div>
    </>
  );
}
export default App;
