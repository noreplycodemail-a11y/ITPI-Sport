import api from './axios.api';

export const submitContactInquiry = async (payload) => {
  const { data } = await api.post('/api/contacts/create', payload);
  return data;
};
