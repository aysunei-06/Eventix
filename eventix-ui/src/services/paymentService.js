import api from "./api";

const paymentService = {
    confirm: async (sessionId) => {

  confirm: async (sessionId) => {
  const response = await api.post(`/Payment/confirm/${sessionId}`);
  return response.data;
}},
  checkout: async (orderId) => {

    const response = await api.post(`/Payment/checkout/${orderId}`);

    return response.data.data;

  }

};

export default paymentService;