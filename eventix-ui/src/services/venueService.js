import api from "./api";

const venueService = {
    getAll: async () => {
        const response = await api.get("/Venue");
        return response.data.data;
    }
};

export default venueService;