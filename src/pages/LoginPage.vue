
<script setup>

    
    import { watch, ref, onBeforeMount  } from 'vue';
    import { Notyf } from 'notyf';

    import axios from 'axios';
    import api from '../api.js';

    import { useGlobalStore } from '../stores/global.js';

    import { useRouter } from 'vue-router';

    const router = useRouter();

    const { getUserDetails } = useGlobalStore();

    const {user} = useGlobalStore();
    
    const email = ref("");
    const password = ref("");
    const isEnabled = ref(false);

    const notyf = new Notyf();

    const mockUsers = [
    {
        email: 'admin@mail.com',
        password: 'admin123',
        isAdmin: true
    },
    {
        email: 'user@test.com',
        password: 'user123',
        isAdmin: false
    }
];

    watch([email,password], (currentValue, oldValue) => {

        if(currentValue.every(input => input !== "")){
            isEnabled.value = true
        } else {
            isEnabled.value = false
        }
    });

    async function handleSubmit(e){

        e.preventDefault();

        try {

            /*
            let res = await axios.post('http://localhost:4000/users/login', {
                email: email.value,
                password: password.value
            })
            */
            let res = await api.post('/users/login', {
                email: email.value,
                password: password.value
            })

            if(res.data) {

                notyf.success("Login Successful");

                
                //localStorage.setItem("email", email.value);
                localStorage.setItem("token", res.data.access);

                //getUserDetails(email.value);
                getUserDetails(res.data.access);

                email.value = "";
                password.value = "";

                router.push({ path: '/'})
            }

        } catch(e) {

            if(e.response.status === 404 || e.response.status === 401 || e.response.status === 400) {
                notyf.error(e.response.data.message);
            } else {
                notyf.error("Login Failed. Please contact administrator.")
            }
        }
    }

    onBeforeMount(()=>{
        if(user.token){
            router.push({path: "/"})
        }
    })
</script>

<template>
    <div class="container-fluid login-container">
        <h1 class="my-5 pt-3 text-center login-title">WELCOME BACK</h1> 
        <div class="row d-flex justify-content-center">
            <div class="col-md-5 border rounded-3 mx-auto p-5 login-card">
                <form v-on:submit="handleSubmit">
                    <div class="mb-3">
                        <label for="emailInput" class="form-label">Email Address</label>
                        <input type="email" class="form-control" id="emailInput" v-model="email" />
                        <span v-if="email === ''" class="text-danger small">Email is required.</span>
                    </div>
                    <div class="mb-3">
                        <label for="passwordInput" class="form-label">Password</label>
                        <input type="password" class="form-control" id="passwordInput" v-model="password" />
                        <span v-if="password === ''" class="text-danger small">Password is required.</span>
                    </div>
                    <div class="d-grid mt-5">
                        <button type="submit" class="btn btn-primary btn-block login-btn" v-if="isEnabled">LOGIN</button>
                        <button type="submit" class="btn btn-danger btn-block login-btn" disabled v-else>LOGIN</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.login-container {
    font-family: 'Roboto Condensed', sans-serif;
    padding-bottom: 50px;
}

.login-title {
    color: #000000;
    font-size: 38px;
    font-weight: 900;
    letter-spacing: 2px;
}

.login-card {
    background-color: #ffffff;
    border: 1px solid #dddddd !important;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.login-card .form-label {
    color: #000000;
    font-size: 15px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.login-card .form-control {
    border: 1px solid #cccccc;
    border-radius: 4px;
    padding: 12px;
    font-size: 15px;
    font-family: 'Roboto Condensed', sans-serif;
}

.login-card .form-control:focus {
    border-color: #e4002b;
    box-shadow: 0 0 0 0.2rem rgba(228, 0, 43, 0.15);
}

.login-btn {
    background-color: #e4002b;
    border: 1px solid #e4002b;
    color: #ffffff;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 1px;
    padding: 13px;
    border-radius: 3px;
    transition: 0.3s ease;
}

.login-btn:hover:not(:disabled) {
    background-color: #000000;
    border-color: #000000;
    color: #ffffff;
}

.login-btn:disabled {
    background-color: #777777;
    border-color: #777777;
    opacity: 0.6;
}
</style>
