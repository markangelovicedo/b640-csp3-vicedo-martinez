
<template>
    <div class="container-fluid mt-4 px-4">

        <!-- Page Header -->
        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2 class="fw-bold">Admin Dashboard</h2>
                <p class="text-muted">Manage your sneaker products.</p>
            </div>
        </div>

        <!-- Dashboard Overview -->
        <div class="row g-3">

            <div class="col-md-4">
                <div class="card shadow-sm p-3">
                    <h6 class="text-muted">Total Products</h6>
                    <h3>{{ totalProducts }}</h3>
                </div>
            </div>

            <div class="col-md-4">
                <div class="card shadow-sm p-3">
                    <h6 class="text-muted">Total Stock</h6>
                    <h3>{{ totalStocks }}</h3>
                </div>
            </div>

            <div class="col-md-4">
                <div class="card shadow-sm p-3">
                    <h6 class="text-muted">Product Categories</h6>
                    <h3>{{ productCategories }}</h3>
                </div>
            </div>

        </div>

        <!-- Products Section -->
        <div class="mt-5">

            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h3 class="fw-bold">All Products</h3>
                    <p class="text-muted">Manage your sneaker inventory.</p>
                </div>

                <button class="btn btn-dark" @click="openCreateForm">
                    <i class="bi bi-plus-lg"></i> Add Product
                </button>
            </div>

            <div class="card shadow-sm">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">

                        <thead class="table-light">
                            <tr>
                                <th>Product</th>
                                <th>Brand</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr v-for="product in products" :key="product.id">

                                <!-- Product Image and Name -->
                                <td>
                                    <div class="d-flex align-items-center gap-3">
                                        <img
                                            :src="product.image"
                                            :alt="product.name"
                                            width="60"
                                            height="60"
                                            style="object-fit: contain;"
                                        >

                                        <span class="fw-semibold">
                                            {{ product.name }}
                                        </span>
                                    </div>
                                </td>

                                <td>{{ product.brand }}</td>

                                <td>₱{{ Number(product.price).toLocaleString() }}</td>

                                <td>{{ product.stock }}</td>

                                <!-- Product Status -->
                                <td>
                                    <span
                                        class="badge"
                                        :class="product.isActive ? 'bg-success' : 'bg-danger'"
                                    >
                                        {{ product.isActive ? 'Active' : 'Inactive' }}
                                    </span>
                                </td>

                                <!-- Actions -->
                                <td>
                                    <div class="d-flex gap-2">

                                        <button
                                            class="btn btn-sm btn-outline-dark"
                                            @click="editProduct(product)"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            v-if="product.isActive"
                                            class="btn btn-sm btn-outline-danger"
                                            @click="toggleProductStatus(product)"
                                        >
                                            Deactivate
                                        </button>

                                        <button
                                            v-else
                                            class="btn btn-sm btn-outline-success"
                                            @click="toggleProductStatus(product)"
                                        >
                                            Reactivate
                                        </button>

                                    </div>
                                </td>

                            </tr>

                            <tr v-if="products.length === 0">
                                <td colspan="6" class="text-center py-4">
                                    No products available.
                                </td>
                            </tr>

                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Create / Edit Product Modal -->
        <div v-if="showForm" class="modal d-block" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">

                    <div class="modal-header">
                        <h5 class="modal-title">
                            {{ isEditing ? 'Update Product' : 'Create Product' }}
                        </h5>

                        <button
                            type="button"
                            class="btn-close"
                            @click="closeForm"
                        ></button>
                    </div>

                    <div class="modal-body">

                        <!-- Product Name -->
                        <div class="mb-3">
                            <label class="form-label">Product Name</label>
                            <input
                                type="text"
                                class="form-control"
                                placeholder="Enter product name"
                                v-model="newProduct.name"
                            >
                        </div>

                        <!-- Brand -->
                        <div class="mb-3">
                            <label class="form-label">Brand</label>
                            <input
                                type="text"
                                class="form-control"
                                placeholder="Enter brand"
                                v-model="newProduct.brand"
                            >
                        </div>

                        <!-- Price -->
                        <div class="mb-3">
                            <label class="form-label">Price</label>
                            <input
                                type="number"
                                class="form-control"
                                placeholder="Enter price"
                                v-model="newProduct.price"
                            >
                        </div>

                        <!-- Stock -->
                        <div class="mb-3">
                            <label class="form-label">Stock</label>
                            <input
                                type="number"
                                class="form-control"
                                placeholder="Enter stock quantity"
                                v-model="newProduct.stock"
                            >
                        </div>

                        <!-- Product Image -->
                        <div class="mb-3">
                            <label class="form-label">Product Image</label>
                            <input
                                type="file"
                                class="form-control"
                                accept="image/*"
                                @change="handleImage"
                            >
                        </div>

                    </div>

                    <div class="modal-footer">

                        <button
                            class="btn btn-secondary"
                            @click="closeForm"
                        >
                            Cancel
                        </button>

                        <button
                            class="btn btn-dark"
                            @click="saveProduct"
                        >
                            {{ isEditing ? 'Update Product' : 'Create Product' }}
                        </button>

                    </div>

                </div>
            </div>
        </div>

    </div>
</template>

<script setup>

    import { ref, computed, watch } from 'vue';

    import { useProductStore } from '../stores/productStore';

    const productStore = useProductStore();

    const showForm = ref(false);
    const isEditing = ref(false);
    const editingProductId = ref(null);

    const newProduct = ref({
        name: '',
        brand: '',
        price: '',
        stock: '',
        image: ''
    });

    const products = computed(() => productStore.products);

    // Dashboard Computed Properties
    const totalProducts = computed(() => productStore.totalProducts);

    const totalStocks = computed(() => productStore.totalStocks);

    const productCategories = computed(() => {
        return new Set(products.value.map(product => product.brand)).size;
    });

    // Reset Product Form
    function resetForm() {
        newProduct.value = {
            name: '',
            brand: '',
            price: '',
            stock: '',
            image: ''
        };

        editingProductId.value = null;
        isEditing.value = false;
    }

    // Open Create Form
    function openCreateForm() {
        resetForm();
        showForm.value = true;
    }

    // Close Form
    function closeForm() {
        showForm.value = false;
        resetForm();
    }

    // Edit Product
    function editProduct(product) {

        isEditing.value = true;
        editingProductId.value = product.id;

        newProduct.value = {
            name: product.name,
            brand: product.brand,
            price: product.price,
            stock: product.stock,
            image: product.image
        };

        showForm.value = true;
    }

    // Create / Update Product
    function saveProduct() {

        if (
            !newProduct.value.name.trim() ||
            !newProduct.value.brand.trim() ||
            newProduct.value.price === '' ||
            newProduct.value.stock === '' ||
            Number(newProduct.value.price) < 0 ||
            Number(newProduct.value.stock) < 0
        ) {
            alert('Please complete all product information.');
            return;
        }

        if (isEditing.value) {

            productStore.updateProduct({
                id: editingProductId.value,
                name: newProduct.value.name,
                brand: newProduct.value.brand,
                price: Number(newProduct.value.price),
                stock: Number(newProduct.value.stock),
                image: newProduct.value.image
            });

        } else {

            productStore.addProduct({
                name: newProduct.value.name,
                brand: newProduct.value.brand,
                price: Number(newProduct.value.price),
                stock: Number(newProduct.value.stock),
                image: newProduct.value.image
            });

        }

        closeForm();
    }

    // Deactivate / Reactivate Product
    function toggleProductStatus(product) {

        productStore.toggleProductStatus(product.id);

    }

    // Handle Product Image
    function handleImage(event) {

        const file = event.target.files[0];

        if (!file) {
            return;
        }

        // Check if the selected file is an image
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file.');
            return;
        }

        // Limit image size to 2MB
        if (file.size > 2 * 1024 * 1024) {
            alert('Image size must not exceed 2MB.');
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            newProduct.value.image = reader.result;
        };

        reader.onerror = () => {
            alert('Failed to read image.');
        };

        reader.readAsDataURL(file);
    }

</script>


<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.container-fluid {
    font-family: 'Roboto Condensed', sans-serif;
}

/* Dashboard Heading */
h2, h3 {
    color: #000000;
    font-weight: 900;
    letter-spacing: 0.5px;
}

h6 {
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Dashboard Cards */
.card {
    background-color: #ffffff;
    border: 1px solid #dddddd;
    border-radius: 5px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08) !important;
}

/* Overview Numbers */
.card h3 {
    color: #e4002b;
    font-size: 30px;
}

/* Add Product Button */
.btn-dark {
    background-color: #e4002b;
    border-color: #e4002b;
    color: #ffffff;
    font-weight: 800;
    letter-spacing: 0.5px;
    border-radius: 3px;
    transition: 0.3s ease;
}

.btn-dark:hover {
    background-color: #000000;
    border-color: #000000;
}

/* Product Table */
.table {
    font-size: 15px;
}

.table thead th {
    background-color: #000000;
    color: #ffffff;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 15px;
}

.table tbody td {
    padding: 15px;
}

.table-hover tbody tr:hover {
    background-color: #fff5f5;
}

/* Product Images */
.table img {
    background-color: #f8f8f8;
    border-radius: 5px;
    padding: 5px;
}

/* Action Buttons */
.btn-outline-dark {
    color: #000000;
    border-color: #000000;
    font-weight: 700;
}

.btn-outline-dark:hover {
    background-color: #000000;
    color: #ffffff;
}

.btn-outline-danger {
    font-weight: 700;
}

.btn-outline-success {
    font-weight: 700;
}

/* Product Status */
.badge {
    padding: 7px 12px;
    font-size: 12px;
    border-radius: 3px;
}

/* Modal */
.modal-content {
    border: none;
    border-radius: 5px;
    font-family: 'Roboto Condensed', sans-serif;
}

.modal-header {
    background-color: #000000;
    color: #ffffff;
}

.modal-title {
    font-weight: 800;
    text-transform: uppercase;
}

.modal-header .btn-close {
    filter: invert(1);
}

.modal-body .form-label {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 14px;
}

.modal-body .form-control {
    border: 1px solid #cccccc;
    border-radius: 4px;
    padding: 11px;
}

.modal-body .form-control:focus {
    border-color: #e4002b;
    box-shadow: 0 0 0 0.2rem rgba(228, 0, 43, 0.15);
}

.modal-footer .btn-secondary {
    border-radius: 3px;
    font-weight: 700;
}

@media (max-width: 768px) {
    .container-fluid {
        padding-left: 15px !important;
        padding-right: 15px !important;
    }

    .table {
        min-width: 750px;
    }

    h2 {
        font-size: 25px;
    }
}
</style>

