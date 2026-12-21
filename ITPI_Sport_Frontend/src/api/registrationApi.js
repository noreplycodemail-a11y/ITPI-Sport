import api from './axios';

export const submitChapterNomination = async (payload) => {
  const { data } = await api.post('/api/registrations/chapter', payload);
  return data;
};

export const submitIndividualDelegate = async (payload) => {
  const { data } = await api.post('/api/registrations/individual', payload);
  return data;
};
