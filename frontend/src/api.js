import axios from "axios";

// use relative path and rely on the dev-server proxy to avoid CORS during development
const api = axios.create({
  baseURL: "/api/",
});

export default api;


