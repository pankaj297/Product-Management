import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Home.module.css";

const Home = () => {
  return (
    <div className={styles.wrapper}>
      {/* Navbar */}
      <header className={styles.navbar}>
        <img className={styles.logo} src="./images/logo.png" alt="logo" />
      </header>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroText}>
          <h2 className={styles.heroTitle}>
            Organize Your <span>Daily Do</span>
          </h2>
          <p className={styles.heroSubtitle}>
            Stay productive, manage tasks by categories, and achieve your goals
            every day 🚀
          </p>
          <div className={styles.heroButtons}>
            <Link to="/register" className={styles.primaryBtn}>
              ✨ Start Now
            </Link>

            <Link to="/login" className={styles.primaryBtn}>
              🔑 Login
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}>
          <img src="./images/home2.png" alt="DailyDo tasks" />
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.feature}>
          <img src="./images/management.png" alt="Tasks" />
          <h3>Easy Task Management</h3>
          <p>Add, edit, and complete tasks with just a few clicks.</p>
        </div>
        <div className={styles.feature}>
          <img src="./images/categories.png" alt="Categories" />
          <h3>Smart Categories</h3>
          <p>Organize tasks by categories to stay focused.</p>
        </div>
        <div className={styles.feature}>
          <img src="./images/productivity.png" alt="Productivity" />
          <h3>Boost Productivity</h3>
          <p>Track progress and reach your goals faster.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} DailyDo · All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
