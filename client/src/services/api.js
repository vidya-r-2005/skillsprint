import axios from "axios";

const API = axios.create({
  baseURL: "https://skillsprint-api.onrender.com/api",
});

export default API;