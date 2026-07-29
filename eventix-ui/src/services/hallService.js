import api from "./api";

const hallService = {
    getAll: async () => {
        const response = await api.get("/Hall");
        return response.data.data;
    }
};

export default hallService;