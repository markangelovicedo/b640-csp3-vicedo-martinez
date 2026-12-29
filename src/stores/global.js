
import { defineStore } from 'pinia';
import { reactive } from 'vue';
import api from '../api.js';

export const useGlobalStore = defineStore('global', () => {

    const user = reactive({
        token: localStorage.getItem('token'),
        email: null,
        isAdmin: null
    });

    let userDetailsRequest = null;

    async function getUserDetails(token) {

        if (!token) {
            user.token = null;
            user.email = null;
            user.isAdmin = null;
            userDetailsRequest = null;
            return;
        }

        // Reuse the ongoing request if one already exists
        if (userDetailsRequest) {
            return userDetailsRequest;
        }

        user.token = token;

        userDetailsRequest = (async () => {
            try {
                const { data } = await api.get('/users/details');

                user.email = data.email;
                user.isAdmin = data.isAdmin;

                return data;

            } catch (error) {
                user.email = null;
                user.isAdmin = null;
                throw error;

            } finally {
                userDetailsRequest = null;
            }
        })();

        return userDetailsRequest;
    }

    function logout() {
        localStorage.removeItem('token');

        user.token = null;
        user.email = null;
        user.isAdmin = null;

        userDetailsRequest = null;
    }

    return {
        user,
        getUserDetails,
        logout
    };
});
