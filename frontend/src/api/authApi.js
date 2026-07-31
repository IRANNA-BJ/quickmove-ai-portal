import axios from "axios";

const authAPI = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth`,
});

export default authAPI;