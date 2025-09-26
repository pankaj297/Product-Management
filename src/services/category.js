import API from "../api/axios";

  
export const getCategories = () => API.get("/api/categories");
export const addCategory = (category) =>
  API.post("/api/categories/add", category);
export const deleteCategory = (id) =>
  API.delete(`/api/categories/delete/${id}`);
