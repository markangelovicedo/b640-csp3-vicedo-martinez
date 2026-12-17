<template>
	<div class="container-fluid sneaker-section">

		<h1 class="text-center text-primary mb-5">
			MOST WANTED SNEAKERS
		</h1>

		<div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">

			<!-- Card 1 -->
			<div
		        class="col"
		        v-for="product in products"
		        :key="product.id"
		    >

		        <div class="card sneaker-card h-100">

		            <div class="sneaker-image">

		                <span
						    v-if="product.name === 'Jordan Strada Realtree'"
						    class="badge bg-danger"
						>
						    BEST SELLER
						</span>

						<span
						    v-else-if="product.name === 'Nike Zoom Vomero 5'"
						    class="badge bg-success"
						>
						    NEW ARRIVAL
						</span>

						<span
						    v-else-if="product.name === 'Air Jordan 4 Retro'"
						    class="badge bg-warning text-dark"
						>
						    POPULAR
						</span>

					    <img
					        :src="product.image"
					        :alt="product.name"
					        class="card-img-top"
					    >

		            </div>

		            <div class="card-body">

		                <p class="brand-name">
		                    {{ product.brand }}
		                </p>

		                <h5 class="card-title">
						    {{ product.name }}
						</h5>

						<!-- Product Rating -->
						<div class="rating">
						    <span>★★★★★</span>

						    <span>
						        ({{
						            product.name === 'Jordan Strada Realtree' ? '4.9' :
						            product.name === 'Nike Zoom Vomero 5' ? '4.8' :
						            product.name === 'Air Jordan 4 Retro' ? '5.0' : '0.0'
						        }})
						    </span>
						</div>

		                <div class="price-container">
		                    <h4>₱{{ Number(product.price).toLocaleString() }}</h4>
		                </div>

		                <router-link
		                    :to="{
		                        name: 'ProductCatalog',
		                        params: { id: product.id }
		                    }"
		                    class="btn btn-dark w-100 mt-3"
		                >
		                    VIEW DETAILS
		                </router-link>

		            </div>

		        </div>

		    </div>

		</div>
	</div>
</template>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.sneaker-section {
    font-family: 'Roboto Condensed', sans-serif;
    padding: 60px 40px;
    background-color: #ffffff;
}

/* Section Heading */
.sneaker-section h1 {
    color: #000000 !important;
    font-size: 38px;
    font-weight: 900;
    letter-spacing: 2px;
}

/* Sneaker Cards */
.sneaker-card {
    border: 1px solid #eeeeee;
    border-radius: 5px;
    background-color: #ffffff;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.07);
    transition: 0.3s ease;
}

.sneaker-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.13);
}

/* Product Image */
.sneaker-image {
    position: relative;
    background-color: #f8f8f8;
    padding: 20px;
    text-align: center;
}

.sneaker-image img {
    width: 100%;
    height: 250px;
    object-fit: contain;
    transition: 0.3s ease;
}

.sneaker-card:hover .sneaker-image img {
    transform: scale(1.05);
}

/* Product Badge */
.sneaker-image .badge {
    position: absolute;
    top: 15px;
    left: 15px;
    z-index: 1;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.5px;
    padding: 8px 12px;
    border-radius: 3px;
}

.sneaker-image .bg-success,
.sneaker-image .bg-warning {
    background-color: #e4002b !important;
    color: #ffffff !important;
}

/* Card Body */
.sneaker-card .card-body {
    padding: 22px;
}

/* Brand */
.brand-name {
    color: #e4002b;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 1px;
    margin-bottom: 8px;
}

/* Product Name */
.sneaker-card .card-title {
    color: #000000;
    font-size: 18px;
    font-weight: 900;
    line-height: 1.4;
    min-height: 50px;
}

/* Rating */
.rating {
    color: #e4002b;
    font-size: 17px;
    letter-spacing: 2px;
    margin: 12px 0;
    font-weight: 700;
}

.rating span {
    color: #777777;
    font-size: 13px;
    letter-spacing: 0;
}

/* Price */
.price-container {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 15px;
}

.price-container h4 {
    color: #e4002b;
    font-size: 24px;
    font-weight: 900;
    margin: 0;
}

.old-price {
    color: #888888;
    font-size: 15px;
    text-decoration: line-through;
}

/* View Details Button */
.sneaker-card .btn-dark {
    background-color: #e4002b;
    border: 1px solid #e4002b;
    color: #ffffff;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 1px;
    padding: 12px;
    border-radius: 3px;
    transition: 0.3s ease;
}

.sneaker-card .btn-dark:hover {
    background-color: #000000;
    border-color: #000000;
    color: #ffffff;
}

/* Responsive */
@media (max-width: 768px) {
    .sneaker-section {
        padding: 40px 15px;
    }

    .sneaker-section h1 {
        font-size: 28px;
    }

    .sneaker-image img {
        height: 220px;
    }
}
</style>

<script setup>
import { computed } from 'vue';
import { useProductStore } from '../stores/productStore';

const productStore = useProductStore();

const products = computed(() => {
    return productStore.activeProducts.slice(0, 3);
});

console.log(products.value);
</script>
