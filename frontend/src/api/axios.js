// import axios from 'axios';

// const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// API.interceptors.request.use((req) => {
//   const user = localStorage.getItem('user');
//   if (user) req.headers.Authorization = 'Bearer ' + JSON.parse(user).token;
//   return req;
// });

// export default API;

import axios from 'axios';

const API = axios.create({ 
  baseURL: 'https://project-manager-backend-dhv7.onrender.com/api' 
});

API.interceptors.request.use((req) => {
  const user = localStorage.getItem('user');
  if (user) req.headers.Authorization = 'Bearer ' + JSON.parse(user).token;
  return req;
});

export default API;