<script setup>
import logoImage from "@/assets/images/logoImago.webp";
</script>

<template>
    <div class="login-page bg-body-secondary">
        <div class="login-box">
            <h1 class="login-logo">
                <RouterLink
                    :to="{ name: 'auth.signin' }"
                    class="d-inline-flex align-items-center justify-content-center gap-2"
                >
                    <img
                        :src="logoImage"
                        alt="Chat System logo"
                        class="login-logo-image rounded-circle shadow-sm"
                    />
                    <span><b>Chat</b> System</span>
                </RouterLink>
            </h1>

            <div class="card card-outline card-primary">
                <div class="card-body login-card-body">
                    <slot />
                </div>
            </div>

            <p class="text-center text-secondary small mt-3 mb-0">
                Secure access to your academic workspace
            </p>
        </div>
    </div>
</template>
