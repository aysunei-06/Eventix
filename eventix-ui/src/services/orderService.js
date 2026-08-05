import api from "./api";

const endpoint = "/Order";

const orderService = {
  getAll: async () => {
    const response = await api.get(endpoint);
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`${endpoint}/${id}`);
    return response.data.data;
  },

  createOrder: async () => {
    const response = await api.post(endpoint);
    return response.data.data;
  },

  getMyOrders: async () => {
    const response = await api.get(`${endpoint}/my-orders`);
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`${endpoint}/${id}`);
    return response.data;
  },
};

export default orderService;