import { NavLink, Outlet, useNavigate } from "react-router-dom";
import logo from "../assets/jmd.png";

function Layout() {
  const navigate = useNavigate();
const user = JSON.parse(
  localStorage.getItem("user")
);
const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  navigate("/login");
};
  return (
    <div style={{ minHeight: "100vh" }}>
      <div style={topBar}>
  <div
    style={{
      display: "flex",
      alignItems: "center",
    }}
  >
    <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "15px",
  }}
>
  <div
    style={{
      background: "#fff",
      borderRadius: "10px",
      padding: "4px 8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <img
      src={logo}
      alt="JMD Logo"
      style={{
        width: "45px",
        height: "45px",
        objectFit: "contain",
      }}
    />
  </div>

  <div>
    <h2
      style={{
        margin: 0,
        fontSize: "24px",
        fontWeight: "700",
        letterSpacing: "0.5px",
      }}
    >
      JMD Tech Solution
    </h2>

    <div
      style={{
        fontSize: "12px",
        color: "#dbeafe",
        marginTop: "2px",
        letterSpacing: "1px",
        textTransform: "uppercase",
      }}
    >
      Billing • Inventory • Invoicing
    </div>
  </div>
</div>
  </div>

  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",
    }}
  >
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "15px",
  }}
>

  <span>
    📅 {new Date().toLocaleDateString("en-IN")}
  </span>

  <span>
    👤 {user?.username}
  </span>
  <button
    onClick={handleLogout}
    style={{
      background: "#e53935",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "5px",
      cursor: "pointer",
    }}
  >
    Logout
  </button>
</div>
    {/* <div
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "white",
        color: "#1976d2",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
      }}
    >
      A
    </div> */}
  </div>
</div>

      <div style={sidebar}>
        <h3 style={{ marginTop: 0 }}>Menu</h3>
        <hr style={{ borderColor: "rgba(255,255,255,0.3)" }} />

        <NavLink to="/dashboard" style={menuStyle}>
          📊 Dashboard
        </NavLink>

        <NavLink to="/customers" style={menuStyle}>
          👥 Customers
        </NavLink>

        <NavLink to="/products" style={menuStyle}>
          📦 Products
        </NavLink>

        <NavLink to="/invoice" style={menuStyle}>
          🧾 Create Invoice
        </NavLink>

        <NavLink to="/history" style={menuStyle}>
          📜 Invoice History
        </NavLink>
        <NavLink to="/expenses" style={menuStyle}>
          💸 Expenses
        </NavLink>
      </div>

      <div style={content}>
        <div style={{ padding: "30px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

const topBar = {
  height: "70px",
  background:
  "linear-gradient(90deg,#1976d2,#1565c0)",
boxShadow:
  "0 2px 10px rgba(0,0,0,0.15)",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1000,
  boxSizing: "border-box",
  borderBottom:
  "1px solid rgba(255,255,255,0.2)",
};

const logoStyle = {
  width: "50px",
  height: "50px",
  marginRight: "12px",
  borderRadius: "50%",
  background: "white",
};

const sidebar = {
  width: "250px",
  background: "#0b1f3a",
  color: "white",
  padding: "20px",
  position: "fixed",
  top: "70px",
  left: 0,
  bottom: 0,
  overflowY: "auto",
  boxSizing: "border-box",
};

const content = {
  marginLeft: "250px",
  paddingTop: "70px",
  minHeight: "100vh",
  background: "#f5f5f5",
  boxSizing: "border-box",
  overflowX: "hidden",
};

const menuStyle = ({ isActive }) => ({
  display: "block",
  padding: "12px 15px",
  marginBottom: "10px",
  borderRadius: "8px",
  color: "white",
  textDecoration: "none",
  background: isActive ? "#1976d2" : "transparent",
  fontWeight: isActive ? "bold" : "normal",
});

export default Layout;