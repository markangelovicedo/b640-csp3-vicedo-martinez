
<template>
    <div class="container-fluid register-container">
        <h1 class="my-5 pt-3 text-center register-title">CREATE ACCOUNT</h1>

        <div class="row d-flex justify-content-center">
            <div class="col-md-5 border rounded-3 mx-auto p-5 register-card">

                <form v-on:submit="handleSubmit">

                    <div class="mb-3">
                        <label for="fName" class="form-label">First Name</label>
                        <input type="text" class="form-control" id="fName" v-model="firstName" required />
                    </div>

                    <div class="mb-3">
                        <label for="lName" class="form-label">Last Name</label>
                        <input type="text" class="form-control" id="lName" v-model="lastName" required />
                    </div>

                    <div class="mb-3">
                        <label for="mobile" class="form-label">Mobile Number</label>
                        <input type="text" class="form-control" id="mobile" v-model="mobileNo" required />
                    </div>

                    <div class="mb-3">
                        <label for="emailInput" class="form-label">Email Address</label>
                        <input type="email" class="form-control" id="emailInput" v-model="email" required />
                    </div>

                    <div class="mb-3">
                        <label for="passwordInput" class="form-label">Password</label>
                        <input type="password" class="form-control" id="passwordInput" v-model="password" required />
                    </div>

                    <div class="mb-3">
                        <label for="cpasswordInput" class="form-label">Confirm Password</label>
                        <input type="password" class="form-control" id="cpasswordInput" v-model="confirmPass" required />

                        <span v-if="confirmPass !== '' && password !== confirmPass" class="text-danger small">
                            Passwords do not match.
                        </span>
                    </div>

                    <div class="d-grid mt-5">
                        <button type="submit" class="btn btn-primary btn-block register-btn" v-if="isEnabled">
                            CREATE ACCOUNT
                        </button>

                        <button type="submit" class="btn btn-danger btn-block register-btn" disabled v-else>
                            CREATE ACCOUNT
                        </button>
                    </div>

                </form>

            </div>
        </div>
    </div>
</template>


<script setup>

    import { watch, ref, onBeforeMount } from 'vue';
    import { Notyf } from 'notyf';
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';
    import api from '../api.js';

    const firstName = ref("");
    const lastName = ref("");
    const mobileNo = ref("");
    const email = ref("");
    const password = ref("");
    const confirmPass = ref("");

    const isEnabled = ref(false);
    const errorMessage = ref("");

    const notyf = new Notyf();

    const router = useRouter();

    const { user } = useGlobalStore();

    watch([email, password, confirmPass, firstName, lastName, mobileNo], (currentValue) => {

        if (
            currentValue.every(input => input.trim() !== "") &&
            currentValue[1] === currentValue[2]
        ) {
            isEnabled.value = true;
        } else {
            isEnabled.value = false;
        }

    });

    

async function handleSubmit(e) {

    e.preventDefault();

    console.log("Registration Started");
    console.log("Email:", email.value);

    try {

   /*     console.log("Checking email...");

        await api.post('/users/check-email', {
            email: email.value
        });

        console.log("Email check successful");

        console.log("Registering account...");
*/
        let response = await api.post('/users/register', {
            firstName: firstName.value,
            lastName: lastName.value,
            email: email.value,
            mobileNo: mobileNo.value,
            password: password.value
        });

        console.log("Registration Response:", response);
        console.log("Status:", response.status);
        console.log("Response Data:", response.data);

        if(response.status === 201) {

            notyf.success("Registration Successful");

            // Clear values after submission
            firstName.value = "";
            lastName.value = "";
            email.value = "";
            mobileNo.value = "";
            password.value = "";
            confirmPass.value = "";

            router.push({path: '/login'});

        } else {

            notyf.error("Registration Failed. Please contact administrator.");

        }

    } catch(e) {

        console.log("Registration Error:", e);
        console.log("Error Message:", e.message);
        console.log("Status Code:", e.response?.status);
        console.log("Error Response:", e.response?.data);

        if(
            e.response?.status === 404 ||
            e.response?.status === 401 ||
            e.response?.status === 400 ||
            e.response?.status === 409
        ) {

            notyf.error(
                e.response?.data?.message || "Request failed. Please check your information."
            );

        } else {

            notyf.error("Registration Failed. Please contact administrator.");

        }

    }

}

    onBeforeMount(() => {

        if (user.token) {
            router.push({ path: '/' });
        }

    });

</script>


<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;800;900&display=swap');

.register-container {
    font-family: 'Roboto Condensed', sans-serif;
    padding-bottom: 50px;
}

.register-title {
    color: #000000;
    font-size: 38px;
    font-weight: 900;
    letter-spacing: 2px;
}

.register-card {
    background-color: #ffffff;
    border: 1px solid #dddddd !important;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.register-card .form-label {
    color: #000000;
    font-size: 15px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.register-card .form-control {
    border: 1px solid #cccccc;
    border-radius: 4px;
    padding: 12px;
    font-size: 15px;
    font-family: 'Roboto Condensed', sans-serif;
}

.register-card .form-control:focus {
    border-color: #e4002b;
    box-shadow: 0 0 0 0.2rem rgba(228, 0, 43, 0.15);
}

.register-btn {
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

.register-btn:hover:not(:disabled) {
    background-color: #000000;
    border-color: #000000;
    color: #ffffff;
}

.register-btn:disabled {
    background-color: #777777;
    border-color: #777777;
    opacity: 0.6;
}
</style>
