
<template>
  <nav class="navbar navbar-expand-lg sticky-top bg-light shadow-sm">
    <div class="container-fluid">

      <router-link :to="{ name: 'Home' }" class="navbar-brand text-dark fw-bold"> SNEAKER </router-link>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav ms-auto">

          <router-link 
          v-if="!globalStore.user.token"
          :to="{ name: 'Register' }"
          class="nav-link">
            Register
          </router-link>

          <router-link
              v-if="!globalStore.user.token"
              :to="{ name: 'Login' }"
              class="nav-link"
          >
              Login
          </router-link>

          <button
              v-if="globalStore.user.token"
              @click="handleLogout"
              class="nav-link btn btn-link text-decoration-none"
          >
              Logout
          </button>
          <router-link
              v-if="!globalStore.user.token || globalStore.user.isAdmin === false"
              :to="{ name: 'Products' }"
              class="nav-link"
          >
              Products
          </router-link>
          <router-link
              v-if="globalStore.user.token && globalStore.user.isAdmin === true"
              :to="{ name: 'AdminDashboard' }"
              class="nav-link fw-bold"
          >
              <i class="bi bi-speedometer2"></i> ADMIN DASHBOARD
          </router-link>
          <router-link to="/cart" class="nav-link">
              <i class="bi bi-cart3"></i> CART
          </router-link>

        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';

const router = useRouter();
const globalStore = useGlobalStore();

console.log('CURRENT USER:', globalStore.user);
console.log('IS ADMIN:', globalStore.user.isAdmin);
console.log('SHOW PRODUCTS:', globalStore.user.isAdmin !== true);

function handleLogout() {
    globalStore.logout();
    router.push({ name: 'Home' });
}
</script>

<style>
</style>
