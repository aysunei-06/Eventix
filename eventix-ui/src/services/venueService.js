import api from "./api";

const venueService = {
       getAll: async () => {
        const response = await api.get("/Venue");
        return response.data.data;
    },

    getById: async (id) => {
        const response = await api.get(`/Venue/${id}`);
        return response.data.data;
    },

    create: async (data) => {
        const response = await api.post("/Venue", data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await api.put(`/Venue/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/Venue/${id}`);
        return response.data;
    },
};

export default venueService;