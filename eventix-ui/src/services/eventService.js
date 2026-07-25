import api from "./api";

const eventService = {
  getAll: async () => {
    const response = await api.get("/Event");

    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(
      `/Event/${id}`
    );

    return response.data.data;
  },
};

export default eventService;