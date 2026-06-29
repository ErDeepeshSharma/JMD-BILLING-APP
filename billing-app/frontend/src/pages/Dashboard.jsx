import { useEffect, useState } from "react";
import api from "../api/axios";

function Dashboard() {
  const [data, setData] = useState({
    totalCustomers: 0,
    totalProducts: 0,
    totalInvoices: 0,
    todaySales: 0,
    monthlySales: 0,
    totalExpenses: 0,
    netProfit: 0,
    recentInvoices: [],
    lowStockProducts: [],
  });

  useEffect(() => {
  api
    .get("/dashboard")
    .then((res) => setData(res.data))
    .catch((err) => console.log(err));
}, []);

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div style={grid}>
        <div style={cardBlue}>
          <h2>👥</h2>
          <h3>Total Customers</h3>
          <h1>{data.totalCustomers}</h1>
        </div>

        <div style={cardGreen}>
          <h2>📦</h2>
          <h3>Total Products</h3>
          <h1>{data.totalProducts}</h1>
        </div>

        <div style={cardOrange}>
          <h2>🧾</h2>
          <h3>Total Invoices</h3>
          <h1>{data.totalInvoices}</h1>
        </div>

        <div style={cardPurple}>
          <h2>💰</h2>
          <h3>Today Sales</h3>
          <h1>₹{data.todaySales}</h1>
        </div>

        <div style={cardDarkGreen}>
          <h2>📈</h2>
          <h3>Monthly Sales</h3>
          <h1>₹{data.monthlySales}</h1>
        </div>

        <div style={cardRed}>
          <h2>💸</h2>
          <h3>Total Expenses</h3>
          <h1>₹{data.totalExpenses}</h1>
        </div>

        <div style={cardProfit}>
          <h2>🏆</h2>
          <h3>Net Profit</h3>
          <h1>₹{data.netProfit}</h1>
        </div>
      </div>

      <div className="card">
        <h2>🕒 Recent Invoices</h2>

        <table className="table">
          <thead>
            <tr>
              <th>Invoice No</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {data.recentInvoices.map((invoice, index) => (
              <tr key={index}>
                <td>{invoice.invoice_no}</td>
                <td>{invoice.customer_name}</td>
                <td>₹{invoice.total_amount}</td>
                <td>
                  {new Date(invoice.created_at).toLocaleDateString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: "25px" }}>
        <h2>⚠️ Low Stock Products</h2>

        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {data.lowStockProducts.length > 0 ? (
              data.lowStockProducts.map((product, index) => (
                <tr key={index}>
                  <td>{product.name}</td>
                  <td style={{ color: "red", fontWeight: "bold" }}>
                    {product.stock}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" style={{ textAlign: "center" }}>
                  No low stock products 🎉
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px,1fr))",
  gap: "20px",
  marginBottom: "30px",
};

const baseCard = {
  color: "white",
  padding: "25px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
};

const cardBlue = {
  ...baseCard,
  background: "linear-gradient(135deg,#2196f3,#1565c0)",
};

const cardGreen = {
  ...baseCard,
  background: "linear-gradient(135deg,#4caf50,#2e7d32)",
};

const cardOrange = {
  ...baseCard,
  background: "linear-gradient(135deg,#ff9800,#ef6c00)",
};

const cardPurple = {
  ...baseCard,
  background: "linear-gradient(135deg,#7e57c2,#4527a0)",
};

const cardDarkGreen = {
  ...baseCard,
  background: "linear-gradient(135deg,#009688,#00695c)",
};

const cardRed = {
  ...baseCard,
  background: "linear-gradient(135deg,#ef5350,#b71c1c)",
};

const cardProfit = {
  ...baseCard,
  background: "linear-gradient(135deg,#263238,#000000)",
};

export default Dashboard;