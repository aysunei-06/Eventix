import api from "./api";

const profileService = {
  getProfile: async () => {
    const response = await api.get("/Identity/Info");
    return response.data;
  },

  updateProfile: async (data) => {
    const formData = new FormData();

    formData.append("UserName", data.userName);
    formData.append("FirstName", data.firstName);
    formData.append("LastName", data.lastName);
    formData.append("Email", data.email);

    if (data.oldPassword)
      formData.append("OldPassword", data.oldPassword);

    if (data.password)
      formData.append("Password", data.password);

    if (data.confirmPassword)
      formData.append("ConfirmPassword", data.confirmPassword);

    const response = await api.put("/Identity/Update", formData);

    return response.data;
  },
};

export default profileService;