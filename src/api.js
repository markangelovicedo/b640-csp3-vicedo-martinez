import axios from 'axios';

const api = axios.create({
	 ///baseURL: 'http://localhost:4000'
	baseURL: import.meta.env.VITE_ECOMMERCE_WEBSITE_API
});


api.interceptors.request.use((config) => {
	const token = localStorage.getItem("token");

	if(token) {

		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

export default api;