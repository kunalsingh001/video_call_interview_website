import axiosInstance from "../lib/axios";
const API = import.meta.env.VITE_API_URL;
export const sessionApi = {
  createSession: async (data) => {
    const response = await axiosInstance.post(`${API}/sessions`, data);
    return response.data;
  },

  getActiveSessions: async () => {
    const response = await axiosInstance.get(`${API}/sessions/active`);
    return response.data;
  },
  getMyRecentSessions: async () => {
    const response = await axiosInstance.get(`${API}/sessions/my-recent`);
    return response.data;
  },

  getSessionById: async (id) => {
    const response = await axiosInstance.get(`${API}/sessions/${id}`);
    return response.data;
  },

  joinSession: async (id) => {
    const response = await axiosInstance.post(`${API}/sessions/${id}/join`);
    return response.data;
  },
  endSession: async (id) => {
    const response = await axiosInstance.post(`${API}/sessions/${id}/end`);
    return response.data;
  },
  getStreamToken: async () => {
    const response = await axiosInstance.get(`${API}/chat/token`);
    return response.data;
  },
};
