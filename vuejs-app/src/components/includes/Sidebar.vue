<script setup>
import { computed } from "vue";
import logoImage from "@/assets/images/logoImago.webp";
import { useUserStore } from "@/stores/user";

const userStore = useUserStore();

const displayName = computed(() => userStore.name || "Guest User");
const userImage = computed(
    () => userStore.profile_thumbnail || userStore.profile_image || null
);

const initials = computed(() => {
    const name = displayName.value.trim();
    if (!name) return "U";
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");
});
</script>

<template>
    <aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
        <div class="sidebar-brand">
            <RouterLink :to="{ name: 'dashboard' }" class="brand-link">
                <img
                    :src="logoImage"
                    alt="Chat System logo"
                    class="brand-image rounded-circle opacity-75 shadow"
                />
                <span class="brand-text fw-light">Chat System</span>
            </RouterLink>
        </div>

        <div class="sidebar-wrapper">
            <div
                class="d-flex align-items-center gap-2 px-3 py-3 mb-2 border-bottom border-secondary border-opacity-25"
            >
                <img
                    v-if="userImage"
                    :src="userImage"
                    class="rounded-circle shadow-sm flex-shrink-0"
                    style="width: 38px; height: 38px; object-fit: cover"
                    :alt="displayName"
                />
                <span v-else class="avatar-initials avatar-initials-sm">
                    {{ initials }}
                </span>
                <div class="overflow-hidden">
                    <RouterLink
                        :to="{ name: 'Profile' }"
                        class="d-block text-decoration-none text-light fw-semibold text-truncate"
                    >
                        {{ displayName }}
                    </RouterLink>
                    <span class="d-block text-secondary small text-truncate">
                        {{ userStore.email || "Not signed in" }}
                    </span>
                </div>
            </div>

            <nav class="mt-2" aria-label="Main navigation">
                <ul
                    class="nav sidebar-menu flex-column"
                    data-lte-toggle="treeview"
                    role="menu"
                    data-accordion="false"
                >
                    <li class="nav-header">MAIN NAVIGATION</li>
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

                    <li class="nav-header">ACADEMIC MANAGEMENT</li>
                    <li class="nav-item">
                        <RouterLink
                            :to="{ name: 'Students' }"
                            active-class="active"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-users"></i>
                            <p>Students</p>
                        </RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink
                            :to="{ name: 'Tests' }"
                            active-class="active"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-vial"></i>
                            <p>Tests</p>
                        </RouterLink>
                    </li>

                    <li class="nav-header">ACCOUNT</li>
                    <li class="nav-item">
                        <RouterLink
                            :to="{ name: 'Profile' }"
                            active-class="active"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-user-circle"></i>
                            <p>My Profile</p>
                        </RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink
                            :to="{ name: 'auth.signout' }"
                            class="nav-link"
                        >
                            <i class="nav-icon fas fa-sign-out-alt"></i>
                            <p>Sign Out</p>
                        </RouterLink>
                    </li>
                </ul>
            </nav>

            <div class="px-3 mt-4">
                <div
                    class="p-3 rounded-3 sidebar-tip text-white-50 border border-secondary border-opacity-25"
                >
                    <div class="d-flex align-items-center gap-2 mb-1">
                        <i class="fas fa-shield-alt text-primary"></i>
                        <span class="fw-semibold text-white">Secure session</span>
                    </div>
                    <p class="small mb-0">
                        Your data is protected with token-based authentication.
                    </p>
                </div>
            </div>
        </div>
    </aside>
</template>
