import api from "./api";

const endpoint = "/Chat";

const chatService = {
    ask: async (message) => {
        const response = await api.post(endpoint, {
            message,
        });

        return response.data.data.response;
    },
};

export default chatService;