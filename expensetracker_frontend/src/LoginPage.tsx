import axios from "axios";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const login = async () => {
    try {
      const response = await axios.post("http://localhost:8000/user/login", {
        email: emailRef.current?.value,
        password: passwordRef.current?.value,
      });

      if (response?.data?.accessToken) {
        localStorage.setItem("accessToken", response.data.accessToken);
        navigate("/dashboard");
      }
    } catch (e: any) {
      alert(e?.response?.data?.error ?? "Login failed");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #4e73df, #224abe)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Expense Tracker
        </h2>

        <div style={{ marginBottom: "20px" }}>
          <label>Email</label>
          <input
            ref={emailRef}
            type="email"
            placeholder="Enter email"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Password</label>
          <input
            ref={passwordRef}
            type="password"
            placeholder="Enter password"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "12px",
            background: "#4e73df",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
            fontSize: "14px",
          }}
        >
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{
              color: "#4e73df",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Register
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
