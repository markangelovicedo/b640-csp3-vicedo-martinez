import './assets/main.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'notyf/notyf.min.css';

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
            component: AdminDashboardPage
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


const app = createApp(App)

app.use(createPinia());
app.use(router);

app.mount('#app');
