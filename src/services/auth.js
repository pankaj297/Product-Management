import API from "../api/axios";

export const loginUser = (email, password) =>
  API.post("/api/auth/login", { email, password });

export const register = async (name, email, password, file) => {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("email", email);
  formData.append("password", password);
  formData.append("file", file);

  const API = import.meta.env.VITE_API_URL;

  return axios.post(`${API}/api/auth/register`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};

