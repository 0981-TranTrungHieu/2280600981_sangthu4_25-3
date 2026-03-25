const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/product.routes");
const inventoryRoutes = require("./routes/inventory.routes");
const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Inventory API is running" });
});

app.use("/api/products", productRoutes);
app.use("/api/inventories", inventoryRoutes);

app.use(errorHandler);

module.exports = app;
