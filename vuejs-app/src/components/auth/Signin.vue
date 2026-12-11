<template>
    <AuthLayout>
        <p class="login-box-msg">Sign in to start your session</p>

        <form @submit.prevent="signIn">
            <div class="input-group mb-3">
                <input
                    type="email"
                    v-model="user.email"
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

            <div class="input-group mb-3">
                <input
                    type="password"
                    v-model="user.password"
                    class="form-control"
                    placeholder="Password"
                    autocomplete="current-password"
                    :class="{ 'is-invalid': !!userError.password }"
                />
                <div class="input-group-text">
                    <span class="fas fa-lock"></span>
                </div>
                <div class="invalid-feedback">{{ userError.password }}</div>
            </div>

            <div class="d-grid">
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-sign-in-alt me-2"></i>
                    Sign In
                </button>
            </div>
        </form>

        <div class="social-auth-links text-center my-3">
            <p class="text-secondary">— OR —</p>
            <button
                type="button"
                @click="googleSignIn()"
                class="btn btn-danger w-100"
            >
                <i class="fab fa-google me-2"></i>
                Sign in with Google
            </button>
        </div>

        <p class="mb-1">
            <RouterLink :to="{ name: 'auth.reset-password' }">
                I forgot my password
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
import { useRouter } from "vue-router";
import { reactive } from "vue";
import AuthLayout from "@/components/layout/AuthLayout.vue";
import { apiSignIn } from "@/functions/api/auth";
import { LoadingModal, MessageModal, CloseModal } from "@/functions/swal";
import { useUserStore } from "@/stores/user";
import { apiGoogleOAuthRedirect } from "@/functions/api/google-oauth";

const router = useRouter();
const userStore = useUserStore();

const user = reactive({
    email: "",
    password: "",
});

const userError = reactive({
    email: "",
    password: "",
});

const defaultUser = JSON.parse(JSON.stringify(user));
const defaultUserError = JSON.parse(JSON.stringify(userError));

function resetAllState() {
    Object.assign(user, defaultUser);
    Object.assign(userError, defaultUserError);
}

async function signIn() {
    try {
        LoadingModal("Signing In...");
        const response = await apiSignIn(user);
        const { data } = response;
        userStore.setState(data.user);
        userStore.setSanctumToken(data.token);
        resetAllState();
        router.replace({ name: "dashboard" });
        return CloseModal();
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

const googleSignIn = async () => {
    try {
        LoadingModal();
        const response = await apiGoogleOAuthRedirect();
        window.location.href = response.data.redirect_url;
    } catch (error) {
        return MessageModal({
            icon: "error",
            title: "Error",
            text: error.response?.data?.message || error.message,
        });
    }
};
</script>
