<script setup>

import { computed } from 'vue';
import { useProductStore } from '../stores/productStore';

// Access our Pinia product store
const productStore = useProductStore();

// Get only active products
const products = computed(() => productStore.activeProducts);

</script>

<template>

    <div class="container py-5">

        <h1 class="text-center mb-5">
            SNEAKER COLLECTION
        </h1>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">

            <div
                class="col"
                v-for="product in products"
                :key="product.id"
            >

                <div class="card h-100 text-dark">

                    <img
                        :src="product.image"
                        class="card-img-top"
                        :alt="product.name"
                    >

                    <div class="card-body">

                        <h5 class="card-title">
                            {{ product.name }}
                        </h5>
                        <p>Product ID: {{ product.id }}</p>

                        <p class="text-muted">
                            {{ product.brand }}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">

                            <h5>
                                ₱{{ product.price.toLocaleString() }}
                            </h5>

                            <p class="mb-0">
                                Stock: {{ product.stock }}
                            </p>

                            <router-link
                                :to="{ name: 'ProductCatalog', params: { id: product.id } }"
                                class="btn btn-primary"
                            >
                                View Details
                            </router-link>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</template>
