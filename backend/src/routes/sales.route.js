import express from "express";
import { checkoutSale } from "../controller/sales.controller.js";

const salesRoute = express.Router();

salesRoute.post("/sales/checkout", checkoutSale);

export default salesRoute;
