import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import "./App.css";

import Login from "./pages/Login";
import Invoice from "./pages/Invoice";
import Products from "./pages/Products";
import InvoicePrint from "./pages/InvoicePrint";
import InvoiceHistory from "./pages/InvoiceHistory";
import Customers from "./pages/Customers";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import Expenses from "./pages/Expenses";

function ProtectedRoute({ children }) {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    return <Navigate to="/login" />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <Navigate to="/dashboard" />
            }
          />

          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="customers"
            element={<Customers />}
          />

          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="invoice"
            element={<Invoice />}
          />

          <Route
            path="history"
            element={<InvoiceHistory />}
          />
          <Route path="expenses" element={<Expenses />} />
        </Route>

        <Route
          path="/invoice-print"
          element={
            <ProtectedRoute>
              <InvoicePrint />
            </ProtectedRoute>
          }
        />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;