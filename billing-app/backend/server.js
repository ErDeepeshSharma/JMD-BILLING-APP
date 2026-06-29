const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const productRoutes = require("./routes/productRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const customerRoutes = require("./routes/customerRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/products", productRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/expenses", expenseRoutes);

app.get("/", (req, res) => {
  res.send("Billing API Running");
});

app.listen(5000, "0.0.0.0",  () => {
  console.log("Server running on port 5000");
});
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://192.168.1.36:5173/"
    ],
    credentials: true,
  })
);