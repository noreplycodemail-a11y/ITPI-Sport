import api from './axios.api';

export const fetchActiveGames = async () => {
  const { data } = await api.get('/api/games/getForWebsite?active=true');
  return data.games || [];
};
