import './assets/main.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'notyf/notyf.min.css';
import { useGlobalStore } from './stores/global.js';

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

import HomePage from './pages/HomePage.vue';
import RegisterPage from './pages/RegisterPage.vue';
import LoginPage from './pages/LoginPage.vue';
import ProductCatalogPage from './pages/ProductCatalogPage.vue';
import AdminDashboardPage from './pages/AdminDashboardPage.vue';
import CartPage from './pages/CartPage.vue';
import ProductPage from './pages/ProductPage.vue';

import { createRouter, createWebHistory } from 'vue-router';



const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'Home',
            component: HomePage
        },
        {
            path: '/register',
            name: 'Register',
            component: RegisterPage
        },
        {
            path: '/login',
            name: 'Login',
            component: LoginPage
        },
        {
            path: '/products/:id',
            name: 'ProductCatalog',
            component: ProductCatalogPage
        },
        {
            path: '/product',
            name: 'AdminDashboard',
            component: AdminDashboardPage,
            meta: { requiresAdmin: true }
        },
        {
            path: '/cart',
            name: 'Cart',
            component: CartPage
        },
        {
            path: '/products',
            name: 'Products',
            component: ProductPage
        }
    ]
});

router.beforeEach(async (to, from, next) => {

    const globalStore = useGlobalStore();

    if (to.meta.requiresAdmin) {

        if (!globalStore.user.token) {
            return next({ name: 'Login' });
        }

        // Retrieve user details if the role is not loaded
        if (globalStore.user.isAdmin === null) {

            try {
                await globalStore.getUserDetails(globalStore.user.token);
            } catch (error) {
                globalStore.logout();
                return next({ name: 'Login' });
            }

        }

        if (globalStore.user.isAdmin !== true) {
            return next({ name: 'Home' });
        }

    }

    next();

});


const app = createApp(App)

app.use(createPinia());
app.use(router);

app.mount('#app');
