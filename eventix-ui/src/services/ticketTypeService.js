import api from "./api";

const endpoint = "/TicketType";

const ticketTypeService = {
    getAll: async () => {
        const response = await api.get(endpoint);
        return response.data.data;
    },

    getById: async (id) => {
        const response = await api.get(`${endpoint}/${id}`);
        return response.data.data;
    },

    create: async (data) => {
        const response = await api.post(endpoint, data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await api.put(`${endpoint}/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`${endpoint}/${id}`);
        return response.data;
    },
};

export default ticketTypeService;