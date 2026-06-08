import { products } from "../productsData.js";

export const checkoutSale = (req, res) => {
  try {
    const { productId, quantity, discount } = req.body;

    if (!productId || quantity === undefined) {
      return res.status(400).json({
        message: "Please provide productId and quantity",
      });
    }

    const qty = Number(quantity);
    const disc = Number(discount);

    if (isNaN(qty) || qty <= 0) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }
    if (isNaN(disc) || disc < 0) {
      return res.status(400).json({
        message: "Quantity must be 0 or greater than 0",
      });
    }
    const product = products.find((item) => item.id === Number(productId));
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    if (quantity > product.stock) {
      return res.status(400).json({
        message: "Out of stock",
      });
    }

    const markup_price = 20;
    const marketPrice = product.price + (product.price * markup_price) / 100;
    const total = marketPrice * quantity;
    const finalPrice = total - total * (discount / 100);
    product.stock = product.stock - quantity;

    return res.status(200).json({
      message: "Successful",
      finalPrice,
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
