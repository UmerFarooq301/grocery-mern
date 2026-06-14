import api from "./axios.js";

export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"),
  getMe: () => api.get("/auth/me"),
};

export const productAPI = {
  getAll: (params) => api.get("/products", { params }),
  getBySlug: (slug) => api.get(`/products/${slug}`),
  getFeatured: (limit) => api.get("/products/featured", { params: { limit } }),
  getRelated: (id) => api.get(`/products/${id}/related`),
  addReview: (id, data) => api.post(`/products/${id}/reviews`, data),
  create: (data) => api.post("/products", data, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, data) => api.put(`/products/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } }),
  delete: (id) => api.delete(`/products/${id}`),
};

export const categoryAPI = {
  getAll: () => api.get("/categories"),
  getAllAdmin: () => api.get("/categories/admin/all"),
  getBySlug: (slug) => api.get(`/categories/${slug}`),
  create: (data) => api.post("/categories", data, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, data) => api.put(`/categories/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } }),
  delete: (id) => api.delete(`/categories/${id}`),
  toggle: (id) => api.patch(`/categories/${id}/toggle`),
};

export const cartAPI = {
  get: () => api.get("/cart"),
  add: (data) => api.post("/cart", data),
  update: (itemId, data) => api.patch(`/cart/${itemId}`, data),
  remove: (itemId) => api.delete(`/cart/${itemId}`),
  clear: () => api.delete("/cart/clear"),
};

export const wishlistAPI = {
  get: () => api.get("/wishlist"),
  toggle: (productId) => api.post(`/wishlist/${productId}/toggle`),
};

export const orderAPI = {
  place: (data) => api.post("/orders", data),
  getMy: (params) => api.get("/orders/my", { params }),
  getMyById: (id) => api.get(`/orders/my/${id}`),
  cancel: (id) => api.patch(`/orders/my/${id}/cancel`),
  getAll: (params) => api.get("/orders", { params }),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, data) => api.patch(`/orders/${id}/status`, data),
  getStats: () => api.get("/orders/stats"),
  uploadScreenshot: (id, data) => api.post(`/orders/my/${id}/screenshot`, data, { headers: { "Content-Type": "multipart/form-data" } }),
verifyPayment: (id) => api.patch(`/orders/${id}/verify-payment`),
};

export const userAPI = {
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.patch("/users/profile", data),
  changePassword: (data) => api.patch("/users/change-password", data),
  getAddresses: () => api.get("/users/addresses"),
  addAddress: (data) => api.post("/users/addresses", data),
  updateAddress: (id, data) => api.patch(`/users/addresses/${id}`, data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  setDefaultAddress: (id) => api.patch(`/users/addresses/${id}/default`),
  getAll: (params) => api.get("/users", { params }),
  toggleStatus: (id) => api.patch(`/users/${id}/toggle`),
};