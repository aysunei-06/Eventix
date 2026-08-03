import api from "./api";

const eventService = {
  getAll: async () => {
    const response = await api.get("/Event");
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/Event/${id}`);
    return response.data.data;
  },

  create: async (data) => {
    const response = await api.post("/Event", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/Event/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/Event/${id}`);
    return response.data;
  },
};

export default eventService;