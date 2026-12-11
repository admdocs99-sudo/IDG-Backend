<template>
    <div class="app-content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h3 class="mb-0">Dashboard</h3>
                </div>
            </div>
        </div>
    </div>

    <div class="app-content">
        <div class="container-fluid">
            <div class="alert alert-success" role="alert">
                {{ userStore.name }}
                <br />
                {{ userStore.email }}
                <br />
                You are logged in successfully. This is your dashboard.
                <RouterLink :to="{ name: 'auth.signout' }">
                    <i class="fas fa-sign-out-alt text-danger"></i>
                </RouterLink>
            </div>
        </div>
    </div>
</template>
<script setup>
import { useUserStore } from "@/stores/user";
const userStore = useUserStore();
</script>
