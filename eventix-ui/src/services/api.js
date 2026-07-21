// src/services/api.js
import axios from 'axios';

// .NET API-nin işlədiyi portu daxil edin (məsələn: https://localhost:7123/api)
const API = axios.create({
  baseURL: 'https://localhost:7123/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;