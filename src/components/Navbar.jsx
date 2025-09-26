import React, { useContext, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className={styles.wrapper}>
      {/* Left Logo */}
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>
          DailyDo
        </Link>
      </div>

      {/* Right Section */}
      <div className={styles.right}>
        {!user && (
          <div className={styles.authLinks}>
            <Link to="/login" className={styles.btn}>
              Login
            </Link>
            <Link to="/register" className={styles.btn}>
              Register
            </Link>
          </div>
        )}

        {user && (
          <div className={styles.user} ref={dropdownRef}>
            {/* User avatar + name */}
            <button className={styles.userBtn} onClick={() => setOpen(!open)}>
              <img
                src={
                  user.imagePath
                    ? `http://localhost:8080/image/${user.imagePath}`
                    : "/images/default-avatar.png"
                }
                alt="Profile"
                className={styles.userAvatar}
              />
              <span className={styles.userName}>{user.name}</span>
              <span className={`${styles.caret} ${open ? styles.open : ""}`} />
            </button>

            {/* Dropdown */}
            {open && (
              <div className={styles.dropdown}>
                <Link
                  to="/profile"
                  className={styles.dropdownItem}
                  onClick={() => setOpen(false)}
                >
                  View Profile
                </Link>
                <Link
                  to="/"
                  className={`${styles.dropdownItem} ${styles.logoutBtn}`}
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  Logout
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
