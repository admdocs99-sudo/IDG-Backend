<script setup>
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
    <div v-if="route.meta.guarded" class="app-wrapper">
        <RouterView name="navbar" />
        <RouterView name="sidebar" />
        <main class="app-main">
            <RouterView name="default" />
        </main>
        <RouterView name="footer" />
    </div>
    <RouterView v-else />
</template>

<style scoped></style>
