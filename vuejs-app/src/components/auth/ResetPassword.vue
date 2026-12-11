<template>
    <AuthLayout>
        <p class="login-box-msg">
            Enter your email to receive a password reset link
        </p>

        <form @submit.prevent="sendResetPasswordEmail">
            <div class="input-group mb-3">
                <input
                    v-model="user.email"
                    type="email"
                    class="form-control"
                    placeholder="Email"
                    autocomplete="email"
                    :class="{ 'is-invalid': !!userError.email }"
                />
                <div class="input-group-text">
                    <span class="fas fa-envelope"></span>
                </div>
                <div class="invalid-feedback">{{ userError.email }}</div>
            </div>

            <div class="d-grid">
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-paper-plane me-2"></i>
                    Send reset link
                </button>
            </div>
        </form>

        <p class="mt-3 mb-1">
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
import { reactive } from "vue";
import AuthLayout from "@/components/layout/AuthLayout.vue";
import { apiSendResetPasswordEmail } from "@/functions/api/auth";
import { LoadingModal, MessageModal, CloseModal } from "@/functions/swal";

const user = reactive({
    email: "",
});

const userError = reactive({
    email: "",
});

const defaultUser = JSON.parse(JSON.stringify(user));
const defaultUserError = JSON.parse(JSON.stringify(userError));

function resetAllState() {
    Object.assign(user, defaultUser);
    Object.assign(userError, defaultUserError);
}

async function sendResetPasswordEmail() {
    try {
        LoadingModal();
        const response = await apiSendResetPasswordEmail(user.email);
        resetAllState();
        return MessageModal({
            icon: "success",
            title: "Success",
            text: response.data.message,
        });
    } catch (error) {
        const { response } = error;
        if (!response) {
            return MessageModal({
                icon: "error",
                title: "Error",
                text: error.message,
            });
        }
        const { status, data } = response;
        if (status === 422) {
            Object.keys(userError).forEach((key) => {
                userError[key] = data.errors[key] ? data.errors[key][0] : "";
            });
            return CloseModal();
        }
        return MessageModal({
            icon: "error",
            title: "Error",
            text: data.message,
        });
    }
}
</script>
