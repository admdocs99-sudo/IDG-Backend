<script setup>
import { computed } from "vue";

const year = computed(() => new Date().getFullYear());
</script>

<template>
    <footer class="app-footer">
        <div class="float-end d-none d-sm-inline">Version 1.0.0</div>
        <strong>
            Copyright &copy; {{ year }}
            <RouterLink :to="{ name: 'dashboard' }">Chat System</RouterLink>.
        </strong>
        All rights reserved.
    </footer>
</template>
