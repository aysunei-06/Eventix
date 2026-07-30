import api from "./api";

const organizerService = {
        getAll: async () => {
        const response = await api.get("/Organizer");
        return response.data.data;
    },

    getById: async (id) => {
        const response = await api.get(`/Organizer/${id}`);
        return response.data.data;
    },

    create: async (data) => {
        const response = await api.post("/Organizer", data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await api.put(`/Organizer/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/Organizer/${id}`);
        return response.data;
    },
};

export default organizerService;