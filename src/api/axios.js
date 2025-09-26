// single axios instance used by services
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080", // <-- backend root
  withCredentials: true,            // important for session cookies
});

export default API;
