import axios from "axios";

const client = axios.create({
  baseURL: "https://plantcareapi-67w6.onrender.com/api/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 300000,
});

export default client;