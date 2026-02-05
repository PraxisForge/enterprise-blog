// This is the single place we define our server URL
export const API_URL = 'http://127.0.0.1:8000/api';

// Helper to get headers with token
export const getAuthHeaders = () => {
    const token = localStorage.getItem('accessToken');
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
};