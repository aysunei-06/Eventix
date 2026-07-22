// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7123/api', // 🔥 Eventix.API-nin (Swagger) işlədiyi port
});

export default api;