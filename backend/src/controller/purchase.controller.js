import { products } from "../productsData.js";

export const purchaseProduct = (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = products.find((item) => item.id === productId);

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
      message: "Something went wrong",
      error: error,
    });
  }
};
