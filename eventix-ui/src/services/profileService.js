import api from "./api";

const profileService = {
  getProfile: async () => {
    const response = await api.get(
      "/Identity/Info"
    );

    return response.data.data;
  },
};

export default profileService;