import React, { createContext, useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dd_user"));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("dd_user", JSON.stringify(user));
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await API.post("/api/auth/login", { email, password });
      setUser(res.data);
      setLoading(false);
      return { ok: true, user: res.data };
    } catch (err) {
      setLoading(false);
      return { ok: false, error: err.response?.data || err.message };
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      // formData should be FormData object with file,name,email,password
      const res = await API.post("/api/auth/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setLoading(false);
      return { ok: true, data: res.data };
    } catch (err) {
      setLoading(false);
      return { ok: false, error: err.response?.data || err.message };
    }
  };

  const logout = () => {
    // clear local session info on client; backend logout optional
    setUser(null);
    localStorage.removeItem("dd_user");
    // optionally call backend logout if implemented
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, login, register, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
