const Product = require("../models/product.model");

async function createProduct(req, res, next) {
  try {
    const { name, price, description } = req.body;

    if (!name || typeof price !== "number") {
      return res.status(400).json({ message: "name and numeric price are required" });
    }

    const product = await Product.create({ name, price, description });

    return res.status(201).json({
      message: "Product created successfully. Inventory was created automatically.",
      data: product,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createProduct,
};
