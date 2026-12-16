const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const submitContactEnquiry = async (payload) => {
  const res = await fetch(`${API_BASE_URL}/api/contact/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  console.log('submitContactEnquiry response status:', res);

  const text = await res.text();
  console.log('submitContactEnquiry response:', text);
  let result = {}; 
  try {
    result = JSON.parse(text);
  } catch {
    throw new Error('Server error Please try again.');
  }

  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to submit enquiry.');
  }

  return result;
};
