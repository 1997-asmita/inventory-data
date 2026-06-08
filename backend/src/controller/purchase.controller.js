import { products } from "../productsData.js";

export const purchaseProduct = (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({
        message: "Please provide required fields: productId & quantity",
      });
    }

    const qty = Number(quantity);

    if (isNaN(qty) || qty <= 0) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }

    const product = products.find((item) => item.id === Number(productId));

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    product.stock = product.stock + Number(quantity);

    return res.status(200).json({
      message: "Purchase successful",
      updatedStock: product.stock,
    });
  } catch (error) {
    console.log("Error:", error);
    return res.status(500).json({
      message: error.message || "Something went wrong",
      error: error,
    });
  }
};
