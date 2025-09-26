import React, { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Login.module.css";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const res = await login(email, password);
    if (res.ok) {
      navigate("/dashboard");
    } else {
      alert(res.error || "Login failed");
    }
  };

  return (
    <div className={styles.pageContainer}>
      <button className={styles.backButton} onClick={() => navigate("/")}>
        ← Back to Dashboard
      </button>

      {/* Image Section */}
      <div className={styles.imageSection}>
        <img
          src="/images/login.png"
          alt="Login Illustration"
          className={styles.pageImage}
        />
      </div>

      {/* Form Section */}
      <div className={styles.formSection}>
        <h2 className={styles.title}>Welcome Back 👋</h2>
        <form className={styles.formBox} onSubmit={onSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={styles.input}
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={styles.input}
          />
          <button className={styles.button} type="submit">
            Login
          </button>
        </form>
        <p className={styles.footer}>
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
