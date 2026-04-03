import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Add token to headers if it exists
api.interceptors.request.use((config) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo && userInfo.token) {
        config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
});

export const authAPI = {
    login: (data) => api.post('/auth/login', data),
    register: (data) => api.post('/auth/register', data),
    adminLogin: (data) => api.post('/auth/admin/login', data),
    adminRegister: (data) => api.post('/auth/admin/register', data),
    getPendingUsers: () => api.get('/auth/users/pending'),
    updateUserStatus: (id, status) => api.put(`/auth/users/${id}/status`, { status }),
};

export const ticketAPI = {
    track: (pnr) => api.get(`/tickets/track/${pnr}`),
    cancel: (id) => api.put(`/tickets/cancel/${id}`),
    getRefund: (id) => api.get(`/tickets/refund/${id}`),
    book: (data) => api.post('/tickets/book', data),
};

export const chatbotAPI = {
    sendQuery: (data) => api.post('/chatbot/query', data),
};

export const adminAPI = {
    getStats: () => api.get('/admin/stats'),
};

export default api;
