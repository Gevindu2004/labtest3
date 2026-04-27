import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

if (import.meta.env.PROD && !import.meta.env.VITE_API_URL) {
  console.warn(
    "VITE_API_URL is not set. The app is defaulting to localhost, which will fail in production. " +
    "Please set the VITE_API_URL environment variable in your hosting platform."
  );
}

const API = axios.create({
  baseURL,
});

export const getItems = () => API.get("/items");
export const getItemById = (id) => API.get(`/items/${id}`);
export const createItem = (itemData) => API.post("/items", itemData);
export const updateItem = (id, itemData) => API.put(`/items/${id}`, itemData);
export const deleteItem = (id) => API.delete(`/items/${id}`);

export default API;