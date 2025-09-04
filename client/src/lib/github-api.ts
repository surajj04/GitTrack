import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export const githubApi = {
  getUserAnalytics: async (username: string) => {
    const response = await api.get(`/user/${username}`);
    return response.data;
  },
  
  clearCache: async () => {
    const response = await api.post('/cache/clear');
    return response.data;
  },
};

export default githubApi;
