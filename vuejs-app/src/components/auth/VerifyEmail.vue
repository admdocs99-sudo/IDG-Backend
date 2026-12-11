<template>
    <AuthLayout>
        <p class="login-box-msg">Email verification</p>

        <div
            v-if="status"
            :class="{
                'alert alert-success': status === 'success',
                'alert alert-danger': status === 'error',
            }"
            role="alert"
        >
            <i
                :class="{
                    'fas fa-check-circle me-2': status === 'success',
                    'fas fa-exclamation-circle me-2': status === 'error',
                }"
            ></i>
            {{ message }}
        </div>

        <p class="mb-1">
            <RouterLink :to="{ name: 'auth.signin' }">
                Go back to login
            </RouterLink>
        </p>
        <p class="mb-0">
            <RouterLink :to="{ name: 'auth.signup' }">
                Register a new membership
            </RouterLink>
        </p>
    </AuthLayout>
</template>

<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import AuthLayout from "@/components/layout/AuthLayout.vue";
import { LoadingModal, CloseModal } from "@/functions/swal";

const route = useRoute();

const status = ref(null);
const message = ref("");

onMounted(async () => {
    try {
        LoadingModal("Verifying email...");
        const response = await axios.get(new URL(route.query["forwarded-url"]));
        status.value = "success";
        message.value = response.data.message;
    } catch (error) {
        status.value = "error";
        message.value =
            error.response?.data?.message ||
            error.message ||
            "An error occurred during email verification.";
    } finally {
        return CloseModal();
    }
});
</script>
