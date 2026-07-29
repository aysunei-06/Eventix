import api from "./api";

const organizerService = {
    getAll: async () => {
        const response = await api.get("/Organizer");
        return response.data.data;
    }
};

export default organizerService;