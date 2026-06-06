import { products } from "../productsData.js";

export const getProducts = (req, res) => {
  return res.status(200).json({
    data: products,
    message: "Product fetched successfully",
  });
};


