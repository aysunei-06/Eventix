import axios from "axios";

const API_URL = "https://localhost:7192/api/categories"; // Öz API portunu yaz

export const getCategories = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createCategory = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const updateCategory = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteCategory = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};