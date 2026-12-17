const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authroutes");
const orderRoutes = require("./routes/orderRoutes");
require("dotenv").config();
console.log(
  "MongoDB URI exists:",
  Boolean(process.env.MONGODB_URI)
);

console.log(
  "MongoDB URI scheme:",
  process.env.MONGODB_URI?.split("://")[0] || "MISSING"
);

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
  });

app.get("/", (req, res) => {
  res.send("Foodie Backend is Working!");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});