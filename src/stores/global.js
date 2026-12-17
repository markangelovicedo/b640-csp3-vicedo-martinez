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

	    let { data } = await api.get('/users/details');

	    user.email = data.email;
	    user.isAdmin = data.isAdmin;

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