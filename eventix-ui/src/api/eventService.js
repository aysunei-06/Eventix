import api from './axios';

// Bütün tədbirləri gətirmək
export const getEvents = async () => {
  const response = await api.get('/events'); // API Controller endpoint-in
  return response.data;
};

// Tək bir tədbirin təfərrüatını gətirmək
export const getEventById = async (id) => {
  const response = await api.get(`/events/${id}`);
  return response.data;
};