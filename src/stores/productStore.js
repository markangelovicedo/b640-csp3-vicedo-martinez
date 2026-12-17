import { defineStore } from 'pinia';

import jordanStrada from '../assets/images/jordan-strada.webp';
import nikeVomero from '../assets/images/nike-vomero.webp';
import jordanRetro from '../assets/images/jordan-retro.webp';

export const useProductStore = defineStore('product', {

    state: () => {

        const savedProducts = localStorage.getItem('products');

	    const products = savedProducts
	        ? JSON.parse(savedProducts)
	        : [
	            {
	                id: 'jordan-strada',
	                name: 'Jordan Strada Realtree',
	                brand: 'Jordan',
	                price: 7595,
	                stock: 10,
	                image: jordanStrada,
	                isActive: true
	            },
	            {
	                id: 'nike-vomero',
	                name: 'Nike Zoom Vomero 5',
	                brand: 'Nike',
	                price: 8895,
	                stock: 15,
	                image: nikeVomero,
	                isActive: true
	            },
	            {
	                id: 'jordan-retro',
	                name: 'Air Jordan 4 Retro',
	                brand: 'Jordan',
	                price: 12995,
	                stock: 5,
	                image: jordanRetro,
	                isActive: true
	            }
	        ];

	    const productsWithIds = products.map((product, index) => {
	        return {
	            ...product,
	            id: product.id || `product-${Date.now()}-${index}`
	        };
	    });

	    localStorage.setItem('products', JSON.stringify(productsWithIds));

	    return {
	        products: productsWithIds
	    };
	},

    getters: {
        totalProducts: (state) => state.products.length,

        totalStocks: (state) => {
		    return state.products.reduce((total, product) => {
			    return total + product.stock
			}, 0)
		},

		activeProducts: (state) => {
		    return state.products.filter(
		    	product => product.isActive
		    );
		},

		inactiveProducts: (state) => {
			return state.products.filter(
				product => !product.isActive
			)
		}
    },

    actions: {

        saveProducts() {
            localStorage.setItem('products', JSON.stringify(this.products));
        },

        addProduct(product) {

        	const newProduct = {
		        ...product,
		        id: 'product-' + Date.now(),
		        isActive: true
		    };

		    this.products.push(newProduct);

		    this.saveProducts();
		},

		updateProduct(updatedProduct) {

		    const productIndex = this.products.findIndex(
		        product => product.id === updatedProduct.id
		    );

		    if (productIndex !== -1) {

		        this.products[productIndex] = {
		            ...this.products[productIndex],
		            ...updatedProduct
		        };

		        this.saveProducts();

		    }

		},

		toggleProductStatus(productId) {
			const product = this.products.find( product => product.id === productId);

			if(product) {
				product.isActive = !product.isActive;

				this.saveProducts();
			}
		}

    }

});