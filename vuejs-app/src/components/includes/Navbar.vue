<template>
    <nav class="app-header navbar navbar-expand bg-body">
        <div class="container-fluid">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a
                        class="nav-link"
                        data-lte-toggle="sidebar"
                        href="#"
                        role="button"
                        aria-label="Toggle sidebar"
                    >
                        <i class="fas fa-bars"></i>
                    </a>
                </li>
                <li class="nav-item d-none d-md-block">
                    <RouterLink :to="{ name: 'dashboard' }" class="nav-link">
                        <i class="fas fa-home me-1"></i>
                        Home
                    </RouterLink>
                </li>
            </ul>

            <ul class="navbar-nav ms-auto">
                <li class="nav-item">
                    <a
                        class="nav-link"
                        href="#"
                        data-lte-toggle="fullscreen"
                        aria-label="Toggle fullscreen"
                    >
                        <i
                            data-lte-icon="maximize"
                            class="fas fa-expand-arrows-alt"
                        ></i>
                        <i
                            data-lte-icon="minimize"
                            class="fas fa-compress-arrows-alt d-none"
                        ></i>
                    </a>
                </li>

                <li class="nav-item dropdown">
                    <a
                        class="nav-link"
                        href="#"
                        id="bd-theme"
                        aria-label="Toggle color scheme"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <i class="fas fa-sun" data-lte-theme-icon="light"></i>
                        <i
                            class="fas fa-moon d-none"
                            data-lte-theme-icon="dark"
                        ></i>
                        <i
                            class="fas fa-adjust d-none"
                            data-lte-theme-icon="auto"
                        ></i>
                    </a>
                    <ul
                        class="dropdown-menu dropdown-menu-end"
                        aria-labelledby="bd-theme"
                        style="--bs-dropdown-min-width: 8rem"
                    >
                        <li>
                            <button
                                type="button"
                                class="dropdown-item d-flex align-items-center"
                                data-bs-theme-value="light"
                                aria-pressed="false"
                            >
                                <i class="fas fa-sun me-2"></i>
                                Light
                                <i class="fas fa-check ms-auto d-none"></i>
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                class="dropdown-item d-flex align-items-center"
                                data-bs-theme-value="dark"
                                aria-pressed="false"
                            >
                                <i class="fas fa-moon me-2"></i>
                                Dark
                                <i class="fas fa-check ms-auto d-none"></i>
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                class="dropdown-item d-flex align-items-center"
                                data-bs-theme-value="auto"
                                aria-pressed="true"
                            >
                                <i class="fas fa-adjust me-2"></i>
                                Auto
                                <i class="fas fa-check ms-auto d-none"></i>
                            </button>
                        </li>
                    </ul>
                </li>

                <li class="nav-item dropdown user-menu">
                    <a
                        href="#"
                        class="nav-link dropdown-toggle d-flex align-items-center gap-2"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <img
                            v-if="userImage"
                            :src="userImage"
                            class="user-image rounded-circle shadow"
                            :alt="displayName"
                        />
                        <span v-else class="avatar-initials avatar-initials-sm">
                            {{ initials }}
                        </span>
                        <span class="d-none d-xl-inline">{{ displayName }}</span>
                    </a>

                    <ul class="dropdown-menu dropdown-menu-lg dropdown-menu-end">
                        <li class="user-header text-bg-primary">
                            <img
                                v-if="userImage"
                                :src="userImage"
                                class="rounded-circle shadow user-image-lg"
                                :alt="displayName"
                            />
                            <span v-else class="avatar-initials avatar-initials-lg">
                                {{ initials }}
                            </span>
                            <p class="mb-0">
                                {{ displayName }}
                                <small>{{ displayEmail }}</small>
                            </p>
                        </li>
                        <li class="user-footer d-flex justify-content-between">
                            <RouterLink
                                :to="{ name: 'Profile' }"
                                class="btn btn-outline-secondary"
                            >
                                <i class="fas fa-user me-1"></i>
                                Profile
                            </RouterLink>
                            <button
                                type="button"
                                class="btn btn-outline-danger"
                                @click="signOut"
                            >
                                <i class="fas fa-sign-out-alt me-1"></i>
                                Sign out
                            </button>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
    </nav>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import Swal from "sweetalert2";
import { useUserStore } from "@/stores/user";

const router = useRouter();
const userStore = useUserStore();

const displayName = computed(() => userStore.name || "Guest User");
const displayEmail = computed(() => userStore.email || "Not signed in");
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

async function signOut() {
    const result = await Swal.fire({
        title: "Are you sure?",
        text: "You will be signed out from the system!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, sign me out!",
    });

    if (result.isConfirmed) {
        return router.push({ name: "auth.signout" });
    }
}
</script>
