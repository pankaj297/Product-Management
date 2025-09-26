import React, { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Register.module.css"; // ✅ CSS Module import

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please choose an image");

    const form = new FormData();
    form.append("name", name);
    form.append("email", email);
    form.append("password", password);
    form.append("file", file);

    const res = await register(form);
    if (res.ok) {
      alert("Registered — now login");
      navigate("/login");
    } else {
      alert(res.error || "Registration failed");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Left side: Image */}
        <div className={styles.image}>
          <img src="./images/register.png" alt="Register Illustration" />
        </div>

        {/* Right side: Form */}
        <div className={styles.formSection}>
          <h2 className={styles.title}>Create Account</h2>
          <p className={styles.subtitle}>Join us and explore!</p>

          <form className={styles.form} onSubmit={submit}>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              required
            />
            <button type="submit" className={styles.btn}>
              Register
            </button>
          </form>

          <p className={styles.loginLink}>
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
