import { defineStore } from 'pinia';
import { reactive } from 'vue';

import api from '../api.js';

export const useGlobalStore = defineStore('global', () => {

	let user = reactive({
		token: localStorage.getItem('token'),
		email: null,
		isAdmin: null
	})

	async function getUserDetails(token) {
	    if (!token) {
	        user.token = null;
	        user.email = null;
	        user.isAdmin = null;
	        return;
	    }

	    user.token = token;

	    try {
	        let { data } = await api.get('/users/details');

	        console.log('USER DETAILS RESPONSE:', data);

	        user.email = data.email;
	        user.isAdmin = data.isAdmin;

	        console.log('USER EMAIL:', user.email);
	        console.log('USER IS ADMIN:', user.isAdmin);

	    } catch (error) {
	        console.error('GET USER DETAILS ERROR:', error.response?.data || error.message);
	        throw error;
	    }
	}

	function logout() {
	    localStorage.removeItem('token');

	    user.token = null;
	    user.email = null;
	    user.isAdmin = null;
	}

	return {
		user,
		getUserDetails,
		logout
	}
})