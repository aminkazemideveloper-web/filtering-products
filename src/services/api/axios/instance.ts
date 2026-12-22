import axios from "axios";

export const apiRequest = axios.create({
  baseURL: "https://fakestoreapi.noksha.dev/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});
