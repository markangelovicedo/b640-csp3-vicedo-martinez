<template>
    <div class="container-fluid home-container">
        <BannerComponent :bannerProps="bannerProps" />
        <HighlightsComponent />
    </div>
</template>

<script>
import BannerComponent from '../components/BannerComponents.vue';
import HighlightsComponent from '../components/HighlightsComponent.vue';

export default {
    components: {
        BannerComponent,
        HighlightsComponent
    }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.home-container {
    font-family: 'Roboto Condensed', sans-serif !important;
    color: #000000;
}

.home-container h1,
.home-container h2,
.home-container h3,
.home-container h4,
.home-container h5,
.home-container h6,
.home-container p,
.home-container a,
.home-container button,
.home-container span {
    font-family: 'Roboto Condensed', sans-serif !important;
}
</style>