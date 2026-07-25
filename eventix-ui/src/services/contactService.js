import api from "./api";

const contactService = {
  send: async (data) => {
    const formData = new FormData();

    formData.append("Name", data.name);
    formData.append("Email", data.email);
    formData.append("Subject", data.subject);
    formData.append("Message", data.message);

    const response = await api.post(
      "/Contact",
      formData
    );

    return response.data;
  },
};

export default contactService;