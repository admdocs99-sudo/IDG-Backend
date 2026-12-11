<template>
    <aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
        <div class="sidebar-brand">
            <RouterLink to="/" class="brand-link">
                <img
                    :src="logoImage"
                    alt="Chat System Logo"
                    class="brand-image rounded-circle opacity-75 shadow"
                />
                <span class="brand-text fw-light">Chat System</span>
            </RouterLink>
        </div>

        <div class="sidebar-wrapper">
            <div class="user-panel mt-3 pb-3 mb-3 d-flex align-items-center px-3">
                <div class="image me-2">
                    <img
                        :src="emptyImage"
                        class="rounded-circle shadow-sm"
                        style="width: 34px; height: 34px; object-fit: cover"
                        alt="User Image"
                    />
                </div>
                <div class="info">
                    <router-link
                        :to="{ name: 'Profile' }"
                        class="d-block text-decoration-none text-light"
                    >
                        {{ userStore.name }}
                    </router-link>
                </div>
            </div>

            <nav class="mt-2">
                <ul
                    class="nav sidebar-menu flex-column"
                    data-lte-toggle="treeview"
                    role="menu"
                    data-accordion="false"
                >
                    <li class="nav-item">
                        <RouterLink
                            :to="{ name: 'dashboard' }"
                            active-class="active"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-tachometer-alt"></i>
                            <p>Dashboard</p>
                        </RouterLink>
                    </li>

                    <li class="nav-header">Academic Management</li>
                    <li class="nav-item">
                        <router-link
                            :to="{ name: 'Students' }"
                            active-class="active"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-users"></i>
                            <p>Students</p>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link
                            :to="{ name: 'Tests' }"
                            active-class="active"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-vial"></i>
                            <p>Tests</p>
                        </router-link>
                    </li>
                </ul>
            </nav>
        </div>
    </aside>
</template>

<script setup>
import logoImage from "@/assets/images/logoImago.webp";
import emptyImage from "@/assets/images/emptyImage.png";
import { useUserStore } from "@/stores/user";

const userStore = useUserStore();
</script>
