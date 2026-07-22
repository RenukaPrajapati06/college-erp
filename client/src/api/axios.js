import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true // needed to send/receive cookies (refresh token)
});

export default API;