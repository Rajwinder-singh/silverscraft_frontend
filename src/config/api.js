import { default as Axios } from 'axios';

const token = localStorage.getItem('access_token');

const axios = Axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
});

export default axios;