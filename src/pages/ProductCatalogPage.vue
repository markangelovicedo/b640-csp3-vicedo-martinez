<template>
    <div class="container mt-5 mb-5">

        <div v-if="selectedProduct" class="row align-items-center g-5">

            <!-- Product Image -->
            <div class="col-md-6">
                <div class="product-image">
                    <img
                        :src="selectedProduct.image"
                        :alt="selectedProduct.name"
                        class="img-fluid"
                    >
                </div>
            </div>

            <!-- Product Information -->
            <div class="col-md-6">

                <p class="text-secondary fw-bold">
                    {{ selectedProduct.brand }}
                </p>

                <h2 class="fw-bold">
                    {{ selectedProduct.name }}
                </h2>

                <p class="text-muted" v-if="selectedProduct.description">
                    {{ selectedProduct.description }}
                </p>

                <div class="d-flex align-items-center gap-3 mt-4">
                    <h3 class="fw-bold mb-0">
                        ₱{{ selectedProduct.price.toLocaleString() }}
                    </h3>

                    <span
                        v-if="selectedProduct.oldPrice != null"
                        class="text-decoration-line-through text-muted"
                    >
                        ₱{{ selectedProduct.oldPrice.toLocaleString() }}
                    </span>
                </div>

                <!-- Quantity -->
                <div class="mt-4">
				    <label class="fw-bold mb-2">Quantity</label>

				    <div class="d-flex align-items-center gap-3">

				        <button
				            class="btn btn-outline-dark"
				            @click="decreaseQuantity"
				            :disabled="quantity === 1"
				        >
				            -
				        </button>

				        <span>{{ quantity }}</span>

				        <button
				            class="btn btn-outline-dark"
				            @click="increaseQuantity"
				        >
				            +
				        </button>

				    </div>
				</div>

                <!-- Add to Cart -->
                <button
                    class="btn btn-dark w-100 mt-4 py-3"
                    @click="handleAddToCart">
                    ADD TO CART
                </button>

            </div>

        </div>

        <div v-else>
            <h2>Product not found.</h2>
        </div>

    </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { computed, ref } from 'vue';
import { Notyf } from 'notyf';
import { useProductStore } from '../stores/productStore';
import { useGlobalStore } from '../stores/global';


const route = useRoute();
const router = useRouter();
const globalStore = useGlobalStore();
const notyf = new Notyf();

const productStore = useProductStore();

const selectedProduct = computed(() => {
    return productStore.products.find(
        product => product.id === route.params.id
    ) || null;
});


// Selected product

const quantity = ref(1);

function increaseQuantity() {
    quantity.value++;
}

function decreaseQuantity() {
    if (quantity.value > 1) {
        quantity.value--;
    }
}

// Add to Cart
function handleAddToCart() {

    // Check if user is logged in
    if (!globalStore.user.token) {
        notyf.error("Please login first to add products to your cart.");

        router.push({
            name: 'Login',
            query: {
                redirect: route.fullPath
            }
        });

        return;
    }

    // Prevent admins from adding products to cart
    if (globalStore.user.isAdmin === true) {
        notyf.error("Admins are not allowed to add products to cart.");
        return;
    }

    if (!selectedProduct.value) {
        notyf.error("Product not found.");
        return;
    }

    if (!selectedProduct.value.isActive) {
        notyf.error("This product is currently unavailable.");
        return;
    }

    if (selectedProduct.value.stock <= 0) {
        notyf.error("This product is out of stock.");
        return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingProduct = cart.find(
        product => product.id === selectedProduct.value.id
    );

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    if (currentQuantity + quantity.value > selectedProduct.value.stock) {
        notyf.error("Not enough stock available.");
        return;
    }

    if (existingProduct) {

        existingProduct.quantity += quantity.value;

    } else {

        cart.push({
            id: selectedProduct.value.id,
            quantity: quantity.value
        });

    }

    localStorage.setItem('cart', JSON.stringify(cart));

    notyf.success("Product added to cart!");

}

</script>

<style scoped>
.product-image {
    background-color: #f8f8f8;
    border-radius: 15px;
    padding: 30px;
    text-align: center;
}

.product-image img {
    width: 100%;
    max-height: 450px;
    object-fit: contain;
}

/*additional*/ 

@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.container {
    font-family: 'Roboto Condensed', sans-serif;
    padding-top: 20px;
    padding-bottom: 50px;
}

/* Product Image */
.product-image {
    background-color: #f8f8f8;
    border-radius: 5px;
    padding: 30px;
    text-align: center;
    border: 1px solid #eeeeee;
}

.product-image img {
    width: 100%;
    max-height: 450px;
    object-fit: contain;
    transition: 0.3s ease;
}

.product-image img:hover {
    transform: scale(1.04);
}

/* Brand */
.product-image + div p:first-child {
    color: #e4002b !important;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 1px;
}

/* Product Name */
h2.fw-bold {
    color: #000000;
    font-size: 32px;
    font-weight: 900 !important;
    letter-spacing: 0.5px;
}

/* Description */
.text-muted {
    color: #777777 !important;
    font-size: 16px;
    line-height: 1.7;
}

/* Product Price */
h3.fw-bold {
    color: #e4002b;
    font-size: 28px;
    font-weight: 900 !important;
}

/* Old Price */
.text-decoration-line-through {
    font-size: 17px;
}

/* Quantity */
label.fw-bold {
    color: #000000;
    font-weight: 800 !important;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Quantity Buttons */
.btn-outline-dark {
    border: 1px solid #000000;
    color: #000000;
    font-weight: 800;
    border-radius: 3px;
    min-width: 42px;
}

.btn-outline-dark:hover:not(:disabled) {
    background-color: #000000;
    color: #ffffff;
}

/* Add to Cart */
.btn-dark {
    background-color: #e4002b;
    border: 1px solid #e4002b;
    color: #ffffff;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 17px;
    font-weight: 900;
    letter-spacing: 1px;
    border-radius: 3px;
    transition: 0.3s ease;
}

.btn-dark:hover {
    background-color: #000000;
    border-color: #000000;
    color: #ffffff;
}

/* Product Not Found */
h2 {
    font-weight: 900;
}

@media (max-width: 768px) {
    h2.fw-bold {
        font-size: 25px;
    }

    .product-image {
        padding: 15px;
    }

    .product-image img {
        max-height: 350px;
    }
}



</style>