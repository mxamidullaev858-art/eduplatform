import axios from "axios";

export const adminAPI = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API_URL ?? "http://localhost:8000/admin",
  withCredentials: true,
});

export default adminAPI;
