import { logout } from './api';

export const handleLogout = async (navigate) => {
  try {
    // Call backend logout endpoint
    await logout();
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Clear all auth data from localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('role');
    
    // Redirect to login page
    if (navigate) {
      navigate('/login');
    } else {
      window.location.href = '/login';
    }
  }
};

export const isAuthenticated = () => {
  const accessToken = localStorage.getItem('accessToken');
  return !!accessToken;
};

export const getUserRole = () => {
  return localStorage.getItem('role');
};
