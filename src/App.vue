<script>
import NavbarComponent from './components/NavBarComponent.vue';
import { useGlobalStore } from './stores/global.js';
import { onBeforeMount, ref } from 'vue';

export default {
  components: { NavbarComponent },

  setup() {
    const globalStore = useGlobalStore();
    const isAuthReady = ref(false);

    onBeforeMount(async () => {
      try {
        await globalStore.getUserDetails(
          localStorage.getItem("token")
        );
      } catch (error) {
        console.error('Authentication initialization failed:', error);
        globalStore.logout();
      } finally {
        isAuthReady.value = true;
      }
    });

    return { isAuthReady };
  }
}
</script>

<template>
  <NavbarComponent v-if="isAuthReady" />
  <router-view />
</template>

<style scoped></style>
