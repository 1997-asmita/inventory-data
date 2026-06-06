import express from "express";
import cors from "cors";
import productRoutes from "./routes/products.route.js";
import purchaseRoute from "./routes/purchase.route.js";
import salesRoute from "./routes/sales.route.js";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api", productRoutes);
app.use("/api", purchaseRoute);
app.use("/api", salesRoute);

app.listen(5000, () => {
  console.log(`Server is running on port 5000`);
});
