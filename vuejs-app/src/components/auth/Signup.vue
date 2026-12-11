<template>
    <AuthLayout>
        <p class="login-box-msg">Create your account</p>

        <form @submit.prevent="signUp">
            <div class="input-group mb-3">
                <input
                    type="text"
                    v-model="user.name"
                    class="form-control"
                    placeholder="Full name"
                    autocomplete="name"
                    :class="{ 'is-invalid': !!userError.name }"
                />
                <div class="input-group-text">
                    <span class="fas fa-user"></span>
                </div>
                <div class="invalid-feedback">{{ userError.name }}</div>
            </div>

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

            <div class="input-group mb-1">
                <input
                    type="password"
                    v-model="user.password"
                    class="form-control"
                    placeholder="Password"
                    autocomplete="new-password"
                    minlength="6"
                    maxlength="10"
                    :class="{ 'is-invalid': !!userError.password }"
                />
                <div class="input-group-text">
                    <span class="fas fa-lock"></span>
                </div>
                <div class="invalid-feedback">{{ userError.password }}</div>
            </div>
            <div class="form-text mb-3">Use 6 to 10 characters.</div>

            <div class="input-group mb-3">
                <input
                    type="password"
                    v-model="user.password_confirmation"
                    class="form-control"
                    placeholder="Confirm password"
                    autocomplete="new-password"
                    minlength="6"
                    maxlength="10"
                />
                <div class="input-group-text">
                    <span class="fas fa-lock"></span>
                </div>
            </div>

            <div class="d-grid">
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-user-plus me-2"></i>
                    Sign up
                </button>
            </div>
        </form>

        <div class="social-auth-links text-center my-3">
            <p class="text-secondary">— OR —</p>
            <button
                type="button"
                @click="googleSignUp()"
                class="btn btn-danger w-100"
            >
                <i class="fab fa-google me-2"></i>
                Sign up with Google
            </button>
        </div>

        <p class="mb-1">
            <RouterLink :to="{ name: 'auth.signin' }">
                I already have an account
            </RouterLink>
        </p>

        <div v-if="signedUpEmail" class="mt-3">
            <hr />
            <p class="mb-1">
                Signed up with <strong>{{ signedUpEmail }}</strong>
            </p>
            <p class="mb-3">Didn't receive the verification email?</p>
            <div class="d-grid">
                <button
                    type="button"
                    @click="sendVerificationEmail"
                    class="btn btn-secondary"
                >
                    <i class="fas fa-paper-plane me-2"></i>
                    Resend verification email
                </button>
            </div>
        </div>
    </AuthLayout>
</template>

<script setup>
import { reactive, ref } from "vue";
import AuthLayout from "@/components/layout/AuthLayout.vue";
import { apiSignUp, apiSendVerificationEmail } from "@/functions/api/auth";
import { LoadingModal, MessageModal, CloseModal } from "@/functions/swal";
import { apiGoogleOAuthRedirect } from "@/functions/api/google-oauth";

const user = reactive({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
});

const userError = reactive({
    name: "",
    email: "",
    password: "",
});

const defaultUser = JSON.parse(JSON.stringify(user));
const defaultUserError = JSON.parse(JSON.stringify(userError));

function resetAllState() {
    Object.assign(user, defaultUser);
    Object.assign(userError, defaultUserError);
}

async function signUp() {
    resetSignedUpEmail();
    try {
        LoadingModal("Signing Up...");
        await apiSignUp(user);
        signedUpEmail.value = user.email;
        resetAllState();
        return MessageModal({
            icon: "success",
            title: "Success",
            text: "Your account has been created successfully.",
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

const signedUpEmail = ref("");
async function sendVerificationEmail() {
    try {
        LoadingModal("Requesting verification email...");
        const response = await apiSendVerificationEmail(signedUpEmail.value);
        const { data } = response;
        return MessageModal({
            icon: "success",
            title: "Success",
            text: data.message,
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
        const { data } = response;
        return MessageModal({
            icon: "error",
            title: "Error",
            text: data.message,
        });
    }
}
function resetSignedUpEmail() {
    signedUpEmail.value = "";
}

const googleSignUp = async () => {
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
