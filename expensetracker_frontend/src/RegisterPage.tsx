import axios from "axios";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const register = async () => {
    try {
      const name = nameRef.current?.value;

      await axios.post("http://localhost:8000/user/register", {
        email: emailRef.current?.value,
        password: passwordRef.current?.value,
      });

      // store name locally only
      if (name) {
        localStorage.setItem("displayName", name);
      }

      alert("Registered Successfully");
      navigate("/login");
    } catch (e: any) {
      alert(e?.response?.data?.error ?? "Registration failed");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #1cc88a, #17a673)",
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
          Create Account
        </h2>

        <input
          ref={nameRef}
          placeholder="Full Name"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          ref={emailRef}
          placeholder="Email"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          ref={passwordRef}
          type="password"
          placeholder="Password"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={register}
          style={{
            width: "100%",
            padding: "12px",
            background: "#1cc88a",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default RegisterPage;
