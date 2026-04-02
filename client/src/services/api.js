import axios from 'axios';

const API_URL = '/api/';

// Auth Services
export const register = async (userData) => {
    const response = await axios.post(`${API_URL}auth/register`, userData);
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

export const login = async (userData) => {
    const response = await axios.post(`${API_URL}auth/login`, userData);
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('user');
};

// Resume Services
const getAuthConfig = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return {
        headers: {
            Authorization: `Bearer ${user?.token}`,
        },
    };
};

export const getResumes = async () => {
    const response = await axios.get(`${API_URL}resumes`, getAuthConfig());
    return response.data;
};

export const createResume = async (resumeData) => {
    const response = await axios.post(`${API_URL}resumes`, resumeData, getAuthConfig());
    return response.data;
};

export const updateResume = async (id, resumeData) => {
    const response = await axios.put(`${API_URL}resumes/${id}`, resumeData, getAuthConfig());
    return response.data;
};

export const deleteResume = async (id) => {
    const response = await axios.delete(`${API_URL}resumes/${id}`, getAuthConfig());
    return response.data;
};

const apiService = {
    register,
    login,
    logout,
    getResumes,
    createResume,
    updateResume,
    deleteResume,
};

export default apiService;
