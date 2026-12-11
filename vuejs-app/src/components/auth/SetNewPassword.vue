<template>
    <AuthLayout>
        <p class="login-box-msg">Enter your new password</p>

        <form @submit.prevent="setNewPassword">
            <div class="input-group mb-1">
                <input
                    v-model="user.password"
                    type="password"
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
                    v-model="user.password_confirmation"
                    type="password"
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
                    <i class="fas fa-key me-2"></i>
                    Reset password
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
import axios from "axios";
import { reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import AuthLayout from "@/components/layout/AuthLayout.vue";
import { LoadingModal, MessageModal, CloseModal } from "@/functions/swal";

const route = useRoute();
const router = useRouter();

const user = reactive({
    password: "",
    password_confirmation: "",
});

const userError = reactive({
    password: "",
});

const defaultUser = JSON.parse(JSON.stringify(user));
const defaultUserError = JSON.parse(JSON.stringify(userError));

function resetAllState() {
    Object.assign(user, defaultUser);
    Object.assign(userError, defaultUserError);
}

async function setNewPassword() {
    try {
        LoadingModal("Setting new password...");
        const response = await axios.post(
            new URL(route.query["forwarded-url"]),
            user,
        );
        resetAllState();
        await MessageModal(
            { icon: "success", title: "Success", text: response.data.message },
            () => {
                router.push({ name: "auth.signin" });
            },
        );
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
