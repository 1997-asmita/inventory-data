import express from "express";
import { getProducts } from "../controller/product.controller.js";

const productRoute = express.Router();

productRoute.get("/products", getProducts);

export default productRoute;
