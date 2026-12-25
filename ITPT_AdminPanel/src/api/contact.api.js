import api from './axios';

export const fetchContacts = async () => {
  const { data } = await api.get('/api/contacts/get');
  return data.contacts || [];
};

export const removeContact = async (id) => {
  const { data } = await api.delete(`/api/contacts/delete/${id}`);
  return data;
};
