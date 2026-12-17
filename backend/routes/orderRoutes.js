const express = require("express");
const Order = require("../models/order");

const router = express.Router();

// ==================== PLACE ORDER ====================
router.post("/", async (req, res) => {
  try {
    const {
      userEmail,
      fullName,
      phone,
      address,
      paymentMethod,
      items,
      totalAmount,
    } = req.body;

    const order = await Order.create({
      userEmail,
      fullName,
      phone,
      address,
      paymentMethod,
      items,
      totalAmount,
      status: "Confirmed",
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log("Order Error:", error.message);

    res.status(500).json({
      message: "Order failed",
      error: error.message,
    });
  }
});
// ==================== GET ALL ORDERS ====================
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    console.log(
      "Fetch All Orders Error:",
      error.message
    );

    res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message,
    });
  }
});

// ==================== GET MY ORDERS ====================
router.get("/my-orders/:email", async (req, res) => {
  try {
    const { email } = req.params;

    const orders = await Order.find({
      userEmail: email,
    }).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.log("Fetch Orders Error:", error.message);

    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
});
// ==================== GET SINGLE ORDER ====================
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json(order);
  } catch (error) {
    console.log("Single Order Error:", error.message);

    res.status(500).json({
      message: "Failed to fetch order",
      error: error.message,
    });
  }
});
// ==================== UPDATE ORDER STATUS ====================
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.log(
      "Update Status Error:",
      error.message
    );

    res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    });
  }
});
module.exports = router;