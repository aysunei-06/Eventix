import api from "./api";

const eventService = {
  getAll: async () => {
    const response = await api.get("/events");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/events/${id}`);
    return response.data;
  },
};

export default eventService;