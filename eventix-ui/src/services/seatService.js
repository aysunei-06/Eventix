import api from "./api";

const seatService = {

  getSeatsByEvent: async (eventId) => {

    const response = await api.get(`/Seat/event/${eventId}`);

    return response.data.data;

  }

};

export default seatService;