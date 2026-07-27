import api from "./api";

const cartService = {

  getCart: async () => {
    const response = await api.get("/Cart/Get");
    return response.data.data;
  },

  addToCart: async (seatId) => {
    const response = await api.post("/Cart/Add", {
      seatId,
      quantity: 1,
    });

    return response.data;
  },

  removeFromCart: async (seatId) => {
    const response = await api.delete(`/Cart/Remove/${seatId}`);

    return response.data;
  },

  clearCart: async () => {
    const response = await api.delete("/Cart/Clear");

    return response.data;
  },

};

export default cartService;