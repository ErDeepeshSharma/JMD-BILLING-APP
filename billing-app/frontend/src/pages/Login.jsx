import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import logo from "../assets/jmd.png";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("login");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/auth/login",
        { username, password }
      );

      if (res.data.otpSent) {
        alert("OTP sent to your email");
        setStep("otp");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Invalid username or password"
      );
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/auth/verify-otp",
        { username, otp }
      );

      if (res.data.success) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        navigate("/dashboard");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Invalid OTP"
      );
    }
  };

  return (
    <div style={pageStyle}>
      <div style={loginBox}>
        <div style={leftPanel}>
          <img src={logo} alt="JMD Logo" style={logoStyle} />

          <h1>JMD Tech Solution</h1>

          <p>Billing & Inventory Management System</p>

          <div style={featureBox}>
            <p>✅ Create Invoices</p>
            <p>✅ Manage Customers</p>
            <p>✅ Track Products & Stock</p>
            <p>✅ Download PDF Bills</p>
          </div>
        </div>

        <form
          onSubmit={
            step === "login"
              ? handleLogin
              : handleVerifyOtp
          }
          style={formPanel}
        >
          <h2 style={{ color: "#0d47a1" }}>
            {step === "login"
              ? "Welcome Back"
              : "Verify OTP"}
          </h2>

          <p style={{ color: "#777", marginBottom: "25px" }}>
            {step === "login"
              ? "Login to continue"
              : "Enter OTP sent to your email"}
          </p>

          {step === "login" ? (
            <>
              <label style={labelStyle}>Username</label>
              <input
                style={inputStyle}
                placeholder="Enter username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
              />

              <label style={labelStyle}>Password</label>
              <input
                style={inputStyle}
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />
            </>
          ) : (
            <>
              <label style={labelStyle}>OTP</label>
              <input
                style={inputStyle}
                placeholder="Enter 6 digit OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value)
                }
              />

              <button
                type="button"
                style={{
                  ...loginButton,
                  background: "#777",
                  marginBottom: "10px",
                }}
                onClick={() => setStep("login")}
              >
                Back
              </button>
            </>
          )}

          <button type="submit" style={loginButton}>
            {step === "login"
              ? "Send OTP"
              : "Verify OTP"}
          </button>

          <p
            style={{
              marginTop: "20px",
              color: "#999",
              fontSize: "13px",
              textAlign: "center",
            }}
          >
            © {new Date().getFullYear()} JMD Tech Solution
          </p>
        </form>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background:
    "linear-gradient(135deg,#0d47a1,#1976d2,#42a5f5)",
  padding: "20px",
};

const loginBox = {
  width: "850px",
  minHeight: "480px",
  background: "white",
  borderRadius: "18px",
  overflow: "hidden",
  display: "flex",
  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
};

const leftPanel = {
  width: "45%",
  background:
    "linear-gradient(135deg,#0b1f3a,#0d47a1)",
  color: "white",
  padding: "40px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};

const logoStyle = {
  width: "130px",
  height: "100px",
  objectFit: "contain",
  background: "white",
  borderRadius: "12px",
  padding: "8px",
  marginBottom: "20px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};

const featureBox = {
  marginTop: "30px",
  textAlign: "left",
  lineHeight: "1.8",
};

const formPanel = {
  width: "55%",
  padding: "50px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const labelStyle = {
  fontWeight: "bold",
  marginBottom: "6px",
  color: "#333",
};

const inputStyle = {
  padding: "12px",
  marginBottom: "18px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "15px",
  outline: "none",
};

const loginButton = {
  padding: "13px",
  border: "none",
  background:
    "linear-gradient(90deg,#1976d2,#0d47a1)",
  color: "white",
  borderRadius: "8px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px",
};

export default Login;