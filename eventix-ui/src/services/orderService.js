import api from "./api";

const orderService = {

  createOrder: async () => {
    const response = await api.post("/Order");

    return response.data.data;
  },

  getOrders: async () => {
    const response = await api.get("/Order");

    return response.data.data;
  },

  getOrderById: async (id) => {
    const response = await api.get(`/Order/${id}`);

    return response.data.data;
  },

};

export default orderService;