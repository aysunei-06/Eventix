import api from "./api";

const categoryService = {

    getAll: async () => {
        const { data } = await api.get("/Category");
        return data;
    },

    getById: async (id) => {
        const { data } = await api.get(`/Category/${id}`);
        return data;
    },

    create: async (payload) => {
        const { data } = await api.post("/Category", payload);
        return data;
    },

    update: async (id, payload) => {
        const { data } = await api.put(`/Category/${id}`, payload);
        return data;
    },

    delete: async (id) => {
        await api.delete(`/Category/${id}`);
    }

};

export default categoryService;