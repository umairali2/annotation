import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const login = async (username, password) => {
    const response = await axios.post(`${API_URL}/login`, { username, password });
    return response.data;
};

export const getNextEvent = async () => {
    const response = await axios.get(`${API_URL}/events/next`);
    return response.data;
};

export const submitDecision = async (id, data) => {
    const response = await axios.post(`${API_URL}/events/${id}/decision`, data);
    return response.data;
};

export const lookupPlate = async (plateNumber) => {
    const response = await axios.post(`${API_URL}/dmv/lookup`, { plateNumber });
    return response.data;
};
