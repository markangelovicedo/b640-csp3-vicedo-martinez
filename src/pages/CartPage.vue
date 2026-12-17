
<template>
    <div class="container mt-5 mb-5 cart-container">

        <h1 class="fw-bold mb-4 cart-title">MY SHOPPING CART</h1>

        <div v-if="cart.length > 0">

            <div class="card shadow-sm p-4">

                <div
                    v-for="product in cart"
                    :key="product.id"
                    class="row align-items-center border-bottom py-4"
                >

                    <!-- Product Image -->
                    <div class="col-md-2">
                        <img
                            v-if="getProductDetails(product)"
                            :src="getProductDetails(product).image"
                            :alt="getProductDetails(product).name"
                            class="img-fluid cart-image"
                        >
                    </div>

                    <!-- Product Details -->
                    <div class="col-md-4">

                        <p class="text-muted mb-1">
                            {{ getProductDetails(product)?.brand }}
                        </p>

                        <h5 class="fw-bold">
                            {{ getProductDetails(product)?.name }}
                        </h5>

                        <p class="mb-2">
                            ₱{{ Number(getProductDetails(product)?.price || 0).toLocaleString() }}
                        </p>

                        <!-- Remove Product -->
                        <button
                            class="btn btn-sm btn-outline-danger"
                            @click="removeProduct(product)"
                        >
                            <i class="bi bi-trash"></i> REMOVE
                        </button>

                    </div>

                    <!-- Quantity -->
                    <div class="col-md-3">

                        <p class="fw-bold mb-2">Quantity</p>

                        <button
                            class="quantity-btn"
                            @click="decreaseQuantity(product)"
                        >
                            -
                        </button>

                        <span class="mx-3 fw-bold">
                            {{ product.quantity }}
                        </span>

                        <button
                            class="quantity-btn"
                            @click="increaseQuantity(product)"
                        >
                            +
                        </button>

                    </div>

                    <!-- Subtotal -->
                    <div class="col-md-3 text-md-end">

                        <p class="text-muted mb-1">
                            Subtotal
                        </p>

                        <h5 class="fw-bold">
                            ₱{{ getSubtotal(product).toLocaleString() }}
                        </h5>

                    </div>

                </div>

                <!-- Cart Total -->
                <div class="d-flex justify-content-between align-items-center mt-4">

                    <h4 class="fw-bold">TOTAL</h4>

                    <h4 class="fw-bold cart-total">
                        ₱{{ totalPrice.toLocaleString() }}
                    </h4>

                </div>

                <!-- Clear All Items -->
                <div class="text-end mt-4">

                    <button
                        class="btn btn-outline-danger"
                        @click="clearCart"
                    >
                        <i class="bi bi-trash"></i> CLEAR ALL ITEMS
                    </button>

                </div>

            </div>

        </div>

        <!-- Empty Cart -->
        <div v-else class="text-center py-5">

            <i class="bi bi-cart3 cart-icon"></i>

            <h3 class="fw-bold mt-3">
                Your cart is empty.
            </h3>

            <p class="text-muted">
                Browse our collection and add your favorite sneakers.
            </p>

            <router-link to="/" class="btn btn-dark mt-3">
                CONTINUE SHOPPING
            </router-link>

        </div>

    </div>
</template>

<script setup>

import { ref, computed, onMounted } from 'vue';

import { useProductStore } from '../stores/productStore';

const cart = ref([]);

const productStore = useProductStore();

// Calculate Subtotal for Each Product
function getSubtotal(cartItem) {

    const product = getProductDetails(cartItem);

    if (!product) {
        return 0;
    }

    return Number(product.price) * Number(cartItem.quantity);

}

// Calculate Total Price of All Products
const totalPrice = computed(() => {

    return cart.value.reduce((total, product) => {

        return total + getSubtotal(product);

    }, 0);

});

// Increase Quantity
function increaseQuantity(product) {

    product.quantity++;

    localStorage.setItem('cart', JSON.stringify(cart.value));

}

// Decrease Quantity
function decreaseQuantity(product) {

    if (product.quantity > 1) {

        product.quantity--;

    }

    localStorage.setItem('cart', JSON.stringify(cart.value));

}

// Remove Individual Product
function removeProduct(product) {

    if (confirm("Are you sure you want to remove this product?")) {

        cart.value = cart.value.filter(
            item => item.id !== product.id
        );

        localStorage.setItem('cart', JSON.stringify(cart.value));

    }

}

// Clear All Items from Cart
function clearCart() {

    if (confirm("Are you sure you want to remove all items from your cart?")) {

        cart.value = [];

        localStorage.setItem('cart', JSON.stringify(cart.value));

    }

}

function getProductDetails(cartItem) {

    return productStore.products.find(
        product => product.id === cartItem.id
    );

}

// Load Cart from Local Storage
onMounted(() => {

    cart.value = JSON.parse(localStorage.getItem('cart')) || [];

});

</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.cart-container {
    font-family: 'Roboto Condensed', sans-serif;
    min-height: 60vh;
}

/* Cart Title */
.cart-title {
    color: #000000;
    font-size: 32px;
    font-weight: 900;
    letter-spacing: 1px;
}

/* Product Image */
.cart-image {
    width: 120px;
    height: 110px;
    object-fit: contain;
}

/* Quantity Buttons */
.quantity-btn {
    background-color: #ffffff;
    border: 1px solid #000000;
    color: #000000;
    width: 30px;
    height: 30px;
    font-weight: 800;
    border-radius: 3px;
}

.quantity-btn:hover {
    background-color: #000000;
    color: #ffffff;
}

/* Cart Total */
.cart-total {
    color: #e4002b;
}

/* Remove and Clear All Buttons */
.btn-outline-danger {
    border: 1px solid #e4002b;
    color: #e4002b;
    font-family: 'Roboto Condensed', sans-serif;
    font-weight: 800;
    border-radius: 3px;
    font-size: 12px;
    letter-spacing: 0.5px;
}

.btn-outline-danger:hover {
    background-color: #e4002b;
    border-color: #e4002b;
    color: #ffffff;
}

/* Empty Cart Icon */
.cart-icon {
    font-size: 65px;
    color: #777777;
}

</style>
