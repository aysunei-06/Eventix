import api from "./api";

const hallService = {
    getAll: async () => {
        const response = await api.get("/Hall");
        return response.data.data;
    },

    getById: async (id) => {
        const response = await api.get(`/Hall/${id}`);
        return response.data.data;
    },

    create: async (data) => {
        const response = await api.post("/Hall", data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await api.put(`/Hall/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/Hall/${id}`);
        return response.data;
    }
};

export default hallService;