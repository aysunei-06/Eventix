import api from "./api";

const authService = {
  register: async (data) => {
    const formData = new FormData();

    formData.append("FirstName", data.firstName);
    formData.append("LastName", data.lastName);
    formData.append("UserName", data.userName);
    formData.append("Email", data.email);
    formData.append("Password", data.password);
    formData.append("ConfirmPassword", data.confirmPassword);

    const response = await api.post(
      "/Identity/Register",
      formData
    );

    return response.data;
  },

  login: async (data) => {
    const formData = new FormData();

    formData.append(
      "EmailOrUserName",
      data.emailOrUserName
    );

    formData.append(
      "Password",
      data.password
    );

    const response = await api.post(
      "/Identity/Login",
      formData
    );

    localStorage.setItem(
      "accessToken",
      response.data.data.accessToken
    );

    localStorage.setItem(
      "refreshToken",
      response.data.data.refreshToken
    );

    return response.data;
  },

  forgotPassword: async (email) => {
    const formData = new FormData();

    formData.append("Email", email);

    const response = await api.post(
      "/Auth/ForgotPassword",
      formData
    );

    return response.data;
  },

  resetPassword: async (data) => {
    const formData = new FormData();

    formData.append("Email", data.email);
    formData.append("Token", data.token);
    formData.append("Password", data.password);
    formData.append(
      "ConfirmPassword",
      data.confirmPassword
    );

    const response = await api.post(
      "/Auth/ResetPassword",
      formData
    );

    return response.data;
  },

  verifyEmail: async (email, token) => {
    const response = await api.get(
      `/Auth/VerifyEmail?email=${encodeURIComponent(
        email
      )}&token=${encodeURIComponent(token)}`
    );

    return response.data;
  },

  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  },
};

export default authService;