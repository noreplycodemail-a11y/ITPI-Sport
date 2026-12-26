import api from './axios.api';

export const fetchActiveRegions = async () => {
  const { data } = await api.get('/api/regions/getForWebsite?active=true');
  return data.regions || [];
};
