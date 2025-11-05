const API_URL = 'https://inventory-api-starquill.onrender.com';

export const authFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const defaultHeaders = { 'Content-Type': 'application/json' };
  if (token) defaultHeaders['Authorization'] = `Bearer ${token}`;
  const config = { ...options, headers: { ...defaultHeaders, ...options.headers } };
  const response = await fetch(`${API_URL}${endpoint}`, config);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Something went wrong');
  }
  if (options.method === 'DELETE') return;
  return response.json();
};

export const publicFetch = async (endpoint, options = {}) => {
  const config = {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  };
  const response = await fetch(`${API_URL}${endpoint}`, config);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};
