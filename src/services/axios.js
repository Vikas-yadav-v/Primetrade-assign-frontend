import axios from "axios";
import { ROUTES } from "../constants/routes";

const api = axios.create({
  baseURL: ROUTES.baseURL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
