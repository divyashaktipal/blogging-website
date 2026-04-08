const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => ({
  'Authorization': `Bearer ${localStorage.getItem('token')}`,
  'Content-Type': 'application/json'
});

// Auth API calls
export const authAPI = {
  signup: (userData) =>
    fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    }).then(res => res.json()),

  login: (credentials) =>
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    }).then(res => res.json()),

  logout: () => {
    localStorage.removeItem('token');
    return Promise.resolve();
  }
};

// Blog API calls
export const blogAPI = {
  getAll: (page = 1, limit = 10) =>
    fetch(`${API_BASE_URL}/blog?page=${page}&limit=${limit}`)
      .then(res => res.json()),

  getById: (id) =>
    fetch(`${API_BASE_URL}/blog/${id}`)
      .then(res => res.json()),

  search: (query) =>
    fetch(`${API_BASE_URL}/blog/search?q=${query}`)
      .then(res => res.json()),

  create: (blogData) =>
    fetch(`${API_BASE_URL}/blog`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(blogData)
    }).then(res => res.json()),

  update: (id, blogData) =>
    fetch(`${API_BASE_URL}/blog/${id}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(blogData)
    }).then(res => res.json()),

  delete: (id) =>
    fetch(`${API_BASE_URL}/blog/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader()
    }).then(res => res.json()),

  publish: (id) =>
    fetch(`${API_BASE_URL}/blog/${id}/publish`, {
      method: 'PUT',
      headers: getAuthHeader()
    }).then(res => res.json()),

  like: (id) =>
    fetch(`${API_BASE_URL}/blog/${id}/like`, {
      method: 'POST',
      headers: getAuthHeader()
    }).then(res => res.json())
};

// Comment API calls
export const commentAPI = {
  getByBlogId: (blogId) =>
    fetch(`${API_BASE_URL}/comment/blog/${blogId}`)
      .then(res => res.json()),

  create: (commentData) =>
    fetch(`${API_BASE_URL}/comment`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(commentData)
    }).then(res => res.json()),

  delete: (id) =>
    fetch(`${API_BASE_URL}/comment/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader()
    }).then(res => res.json())
};

// User API calls
export const userAPI = {
  getProfile: (userId) =>
    fetch(`${API_BASE_URL}/user/${userId}`)
      .then(res => res.json()),

  getCurrentUser: () =>
    fetch(`${API_BASE_URL}/user/me`, {
      headers: getAuthHeader()
    }).then(res => res.json()),

  updateProfile: (userData) =>
    fetch(`${API_BASE_URL}/user/update-profile`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(userData)
    }).then(res => res.json()),

  changePassword: (passwordData) =>
    fetch(`${API_BASE_URL}/user/change-password`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(passwordData)
    }).then(res => res.json()),

  follow: (userId) =>
    fetch(`${API_BASE_URL}/user/${userId}/follow`, {
      method: 'POST',
      headers: getAuthHeader()
    }).then(res => res.json()),

  unfollow: (userId) =>
    fetch(`${API_BASE_URL}/user/${userId}/unfollow`, {
      method: 'POST',
      headers: getAuthHeader()
    }).then(res => res.json())
};

// Notification API calls
export const notificationAPI = {
  getAll: () =>
    fetch(`${API_BASE_URL}/notification`, {
      headers: getAuthHeader()
    }).then(res => res.json()),

  markAsRead: (id) =>
    fetch(`${API_BASE_URL}/notification/${id}/read`, {
      method: 'PUT',
      headers: getAuthHeader()
    }).then(res => res.json()),

  delete: (id) =>
    fetch(`${API_BASE_URL}/notification/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader()
    }).then(res => res.json())
};

export default {
  authAPI,
  blogAPI,
  commentAPI,
  userAPI,
  notificationAPI
};