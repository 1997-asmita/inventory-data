import express from "express";
import { purchaseProduct } from "../controller/purchase.controller.js";

const purchaseRoute = express.Router();

purchaseRoute.post("/purchase", purchaseProduct);

export default purchaseRoute;
