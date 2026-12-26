import api from './axios';

export const fetchContacts = async (params = {}) => {
  const { data } = await api.get('/api/contacts/get', { params });
  return data.contacts || [];
};

export const removeContact = async (id) => {
  const { data } = await api.delete(`/api/contacts/delete/${id}`);
  return data;
};
