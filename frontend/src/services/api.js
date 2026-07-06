import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (window.location.origin.includes('localhost') ? 'http://localhost:5000/api' : '/api'),
});

// Auto-inject JWT token into Authorization header for administrative requests
API.interceptors.request.use((config) => {
  const adminInfo = localStorage.getItem('adminInfo');
  if (adminInfo) {
    try {
      const { token } = JSON.parse(adminInfo);
      config.headers.Authorization = `Bearer ${token}`;
    } catch (e) {
      console.error('Error parsing adminInfo token', e);
    }
  }
  return config;
});

// Auto-redirect to login on 401 Unauthorized responses for admin requests
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('adminInfo');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export const adminAPI = {
  login: (credentials) => API.post('/admin/login', credentials),
  getMe: () => API.get('/admin/me'),
};

export const devoteeAPI = {
  register: (devoteeData) => API.post('/devotees', devoteeData),
  lookup: (phone) => API.get(`/devotees/lookup/${phone}`),
  sendOTP: (phone) => API.post('/devotees/send-otp', { phone }),
  verifyOTP: (phone, otp) => API.post('/devotees/verify-otp', { phone, otp }),
  update: (id, devoteeData) => API.put(`/devotees/${id}`, devoteeData),
  verify: (devoteeId) => API.get(`/devotees/verify/${devoteeId}`),
  getAll: () => API.get('/devotees'),
};

export const eventAPI = {
  getAll: () => API.get('/events'),
  getByMonth: (year, month) => API.get(`/events/month/${year}/${month}`),
  create: (eventData) => API.post('/events', eventData),
  update: (id, eventData) => API.put(`/events/${id}`, eventData),
  delete: (id) => API.delete(`/events/${id}`),
};

export const galleryAPI = {
  getAll: () => API.get('/gallery'),
  create: (photoData) => API.post('/gallery', photoData),
  delete: (id) => API.delete(`/gallery/${id}`),
};

export const managementAPI = {
  getAll: () => API.get('/management'),
  create: (memberData) => API.post('/management', memberData),
  update: (id, memberData) => API.put(`/management/${id}`, memberData),
  delete: (id) => API.delete(`/management/${id}`),
};

export const announcementAPI = {
  getActive: () => API.get('/announcements'),
  getAll: () => API.get('/announcements/all'),
  create: (announcementData) => API.post('/announcements', announcementData),
  update: (id, announcementData) => API.put(`/announcements/${id}`, announcementData),
  delete: (id) => API.delete(`/announcements/${id}`),
};

export const templeAPI = {
  getInfo: () => API.get('/temple/info'),
  updateInfo: (infoData) => API.put('/temple/info', infoData),
  getDonation: () => API.get('/temple/donation'),
  updateDonation: (donationData) => API.put('/temple/donation', donationData),
};

export default API;
