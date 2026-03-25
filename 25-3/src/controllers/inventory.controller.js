const mongoose = require("mongoose");
const Inventory = require("../models/inventory.model");

function validatePayload(product, quantity) {
  if (!mongoose.Types.ObjectId.isValid(product)) {
    return "product must be a valid ObjectId";
  }

  if (typeof quantity !== "number" || quantity <= 0) {
    return "quantity must be a number greater than 0";
  }

  return null;
}

async function getAllInventories(req, res, next) {
  try {
    const inventories = await Inventory.find().populate("product");
    return res.json({ data: inventories });
  } catch (error) {
    next(error);
  }
}

async function getInventoryById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid inventory ID" });
    }

    const inventory = await Inventory.findById(id).populate("product");

    if (!inventory) {
      return res.status(404).json({ message: "Inventory not found" });
    }

    return res.json({ data: inventory });
  } catch (error) {
    next(error);
  }
}

async function addStock(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const validationError = validatePayload(product, quantity);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product },
      { $inc: { stock: quantity } },
      { new: true }
    ).populate("product");

    if (!inventory) {
      return res.status(404).json({ message: "Inventory for product not found" });
    }

    return res.json({ message: "Add stock successfully", data: inventory });
  } catch (error) {
    next(error);
  }
}

async function removeStock(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const validationError = validatePayload(product, quantity);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product, stock: { $gte: quantity } },
      { $inc: { stock: -quantity } },
      { new: true }
    ).populate("product");

    if (!inventory) {
      return res.status(400).json({ message: "Not enough stock or inventory not found" });
    }

    return res.json({ message: "Remove stock successfully", data: inventory });
  } catch (error) {
    next(error);
  }
}

async function reservation(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const validationError = validatePayload(product, quantity);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product, stock: { $gte: quantity } },
      { $inc: { stock: -quantity, reserved: quantity } },
      { new: true }
    ).populate("product");

    if (!inventory) {
      return res.status(400).json({ message: "Not enough stock or inventory not found" });
    }

    return res.json({ message: "Reservation successfully", data: inventory });
  } catch (error) {
    next(error);
  }
}

async function sold(req, res, next) {
  try {
    const { product, quantity } = req.body;
    const validationError = validatePayload(product, quantity);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product, reserved: { $gte: quantity } },
      { $inc: { reserved: -quantity, soldCount: quantity } },
      { new: true }
    ).populate("product");

    if (!inventory) {
      return res.status(400).json({ message: "Not enough reserved quantity or inventory not found" });
    }

    return res.json({ message: "Sold successfully", data: inventory });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllInventories,
  getInventoryById,
  addStock,
  removeStock,
  reservation,
  sold,
};
