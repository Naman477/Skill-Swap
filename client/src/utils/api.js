import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL
  // Removed withCredentials since we're handling CORS properly on the backend
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for handling token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If error is 401 and we haven't tried to refresh token yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Try to refresh the token
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {});
          
          const { accessToken, refreshToken: newRefreshToken } = response.data;
          
          // Store new tokens
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // If refresh fails, logout user
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('role');
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const register = (userData) => api.post('/auth/register', userData);
export const login = (userData) => api.post('/auth/login', userData);
export const logout = () => api.post('/auth/logout');
export const getProfile = () => api.get('/auth/profile');
export const updateProfile = (userData) => api.put('/auth/profile', userData);

// Users API
export const getUsers = () => api.get('/users');
export const getUserById = (id) => api.get(`/users/profile/${id}`);
export const searchUsersBySkill = (skill) => api.get(`/users/search?skill=${skill}`);
export const banUser = (id) => api.put(`/users/${id}/ban`);
export const unbanUser = (id) => api.put(`/users/${id}/unban`);

// Swaps API
export const createSwap = (swapData) => api.post('/swaps', swapData);
export const getUserSwaps = () => api.get('/swaps/my-swaps');
export const getSwapById = (id) => api.get(`/swaps/${id}`);
export const acceptSwap = (id) => api.put(`/swaps/${id}/accept`);
export const rejectSwap = (id) => api.put(`/swaps/${id}/reject`);
export const cancelSwap = (id) => api.put(`/swaps/${id}/cancel`);

// Feedback API
export const createFeedback = (feedbackData) => api.post('/feedback', feedbackData);
export const getUserFeedback = (userId) => api.get(`/feedback/user/${userId}`);

export default api;