import api from './api';
import { mockApi } from './mock/mockApi';

/**
 * USE_MOCK = true  → always use the in-memory demo store (no backend needed).
 * USE_MOCK = false → try real API first, fall back to mock if unreachable.
 * Flip to false and re-enable the proxy in vite.config.js when the
 * Express + MongoDB backend is running.
 */
const USE_MOCK = true;

async function withFallback(live, fallback) {
  if (USE_MOCK) return fallback();
  try {
    const res = await live();
    return res.data;
  } catch (err) {
    if (!err.response) return fallback();
    throw err;
  }
}

const q = (params = {}) => {
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
  );
  const s = new URLSearchParams(clean).toString();
  return s ? `?${s}` : '';
};

export const authApi = {
  register: (payload) => withFallback(() => api.post('/auth/register', payload), () => mockApi.register(payload)),
  login: (payload) => withFallback(() => api.post('/auth/login', payload), () => mockApi.login(payload)),
  me: () => withFallback(() => api.get('/auth/me'), () => mockApi.me()),
  updateMe: (payload) => withFallback(() => api.put('/auth/me', payload), () => mockApi.updateMe(payload)),
};

export const categoriesApi = {
  list: () => withFallback(() => api.get('/categories'), () => mockApi.listCategories()),
  create: (data) => withFallback(() => api.post('/admin/categories', data), () => mockApi.createCategory(data)),
  update: (id, data) => withFallback(() => api.put(`/admin/categories/${id}`, data), () => mockApi.updateCategory(id, data)),
  remove: (id) => withFallback(() => api.delete(`/admin/categories/${id}`), () => mockApi.deleteCategory(id)),
};

export const servicesApi = {
  list: (params) => withFallback(() => api.get(`/services${q(params)}`), () => mockApi.listServices(params || {})),
  get: (id) => withFallback(() => api.get(`/services/${id}`), () => mockApi.getService(id)),
  create: (data) => withFallback(() => api.post('/services', data), () => mockApi.createService(data)),
  update: (id, data) => withFallback(() => api.put(`/services/${id}`, data), () => mockApi.updateService(id, data)),
  remove: (id) => withFallback(() => api.delete(`/services/${id}`), () => mockApi.deleteService(id)),
};

export const providersApi = {
  list: (params) => withFallback(() => api.get(`/providers${q(params)}`), () => mockApi.listProviders(params || {})),
  get: (id) => withFallback(() => api.get(`/providers/${id}`), () => mockApi.getProvider(id)),
  updateProfile: (data) => withFallback(() => api.put('/providers/profile', data), () => mockApi.updateProviderProfile(data)),
};

export const availabilityApi = {
  create: (data) => withFallback(() => api.post('/availability', data), () => mockApi.createAvailability(data)),
  listFor: (providerId) =>
    withFallback(
      () => api.get(`/availability/${providerId || 'me'}`),
      () => mockApi.listAvailability(providerId)
    ),
  remove: (id) => withFallback(() => api.delete(`/availability/${id}`), () => mockApi.deleteAvailability(id)),
};

export const bookingsApi = {
  create: (data) => withFallback(() => api.post('/bookings', data), () => mockApi.createBooking(data)),
  my: () => withFallback(() => api.get('/bookings/my'), () => mockApi.myBookings()),
  provider: () => withFallback(() => api.get('/bookings/provider'), () => mockApi.providerBookings()),
  all: () => withFallback(() => api.get('/admin/bookings'), () => mockApi.allBookings()),
  get: (id) => withFallback(() => api.get(`/bookings/${id}`), () => mockApi.getBooking(id)),
  updateStatus: (id, payload) =>
    withFallback(() => api.patch(`/bookings/${id}/status`, payload), () => mockApi.updateBookingStatus(id, payload)),
  cancel: (id, payload) =>
    withFallback(() => api.patch(`/bookings/${id}/cancel`, payload || {}), () => mockApi.cancelBooking(id, payload || {})),
};

export const reviewsApi = {
  create: (data) => withFallback(() => api.post('/reviews', data), () => mockApi.createReview(data)),
  mine: () => withFallback(() => api.get('/reviews/my'), () => mockApi.myReviews()),
  provider: () => withFallback(() => api.get('/reviews/provider'), () => mockApi.providerReviews()),
};

export const notificationsApi = {
  list: () => withFallback(() => api.get('/notifications'), () => mockApi.listNotifications()),
  markRead: (id) => withFallback(() => api.patch(`/notifications/${id}/read`), () => mockApi.markNotificationRead(id)),
  markAllRead: () => withFallback(() => api.patch('/notifications/read-all'), () => mockApi.markAllNotificationsRead()),
};

export const complaintsApi = {
  create: (data) => withFallback(() => api.post('/complaints', data), () => mockApi.createComplaint(data)),
  mine: () => withFallback(() => api.get('/complaints/my'), () => mockApi.myComplaints()),
  all: () => withFallback(() => api.get('/complaints'), () => mockApi.allComplaints()),
  resolve: (id, adminNote) =>
    withFallback(() => api.patch(`/complaints/${id}`, { adminNote }), () => mockApi.resolveComplaint(id, adminNote)),
};

export const adminApi = {
  dashboard: () => withFallback(() => api.get('/admin/dashboard'), () => mockApi.adminDashboard()),
  users: () => withFallback(() => api.get('/admin/users'), () => mockApi.listUsers()),
  providers: () => withFallback(() => api.get('/admin/providers'), () => mockApi.listAllProviders()),
  approveProvider: (id, approve) =>
    withFallback(
      () => api.patch(`/admin/providers/${id}/approve`, { approve }),
      () => mockApi.approveProvider(id, approve)
    ),
  blockUser: (id, blocked) =>
    withFallback(() => api.patch(`/admin/users/${id}/block`, { blocked }), () => mockApi.blockUser(id, blocked)),
  stats: () => withFallback(() => api.get('/admin/stats'), () => mockApi.adminStats()),
};
