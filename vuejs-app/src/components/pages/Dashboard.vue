<template>
    <div class="app-content-header">
        <div class="container-fluid">
            <div class="row align-items-center">
                <div class="col-sm-6">
                    <h1 class="mb-0 fs-3">Dashboard</h1>
                </div>
                <div class="col-sm-6">
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb float-sm-end mb-0">
                            <li class="breadcrumb-item">
                                <RouterLink :to="{ name: 'dashboard' }">
                                    Home
                                </RouterLink>
                            </li>
                            <li class="breadcrumb-item active" aria-current="page">
                                Dashboard
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>

    <div class="app-content">
        <div class="container-fluid">
            <div class="card welcome-card border-0 mb-4">
                <div
                    class="card-body d-flex flex-wrap align-items-center gap-4 py-4"
                >
                    <img
                        v-if="userImage"
                        :src="userImage"
                        class="welcome-avatar rounded-circle shadow"
                        :alt="displayName"
                    />
                    <span v-else class="avatar-initials avatar-initials-xl">
                        {{ initials }}
                    </span>

                    <div class="flex-grow-1">
                        <p
                            class="text-uppercase small fw-semibold text-white-50 mb-1"
                        >
                            Welcome back
                        </p>
                        <h2 class="mb-2">Hello, {{ displayName }}</h2>
                        <p class="mb-0 text-white-50">
                            You are signed in as
                            <span class="fw-semibold text-white">
                                {{ displayEmail }}
                            </span>
                        </p>
                    </div>

                    <div class="d-flex flex-wrap gap-2">
                        <RouterLink
                            :to="{ name: 'Profile' }"
                            class="btn btn-light"
                        >
                            <i class="fas fa-user me-2"></i>
                            View profile
                        </RouterLink>
                        <RouterLink
                            :to="{ name: 'auth.signout' }"
                            class="btn btn-outline-light"
                        >
                            <i class="fas fa-sign-out-alt me-2"></i>
                            Sign out
                        </RouterLink>
                    </div>
                </div>
                <i class="fas fa-chart-line welcome-icon"></i>
            </div>

            <div class="row">
                <div class="col-lg-3 col-6">
                    <div class="small-box text-bg-primary">
                        <div class="inner">
                            <h3>{{ studentsCount ?? "—" }}</h3>
                            <p>Students</p>
                        </div>
                        <i class="small-box-icon fas fa-users"></i>
                        <RouterLink
                            :to="{ name: 'Students' }"
                            class="small-box-footer link-light link-underline-opacity-0 link-underline-opacity-50-hover"
                        >
                            Manage students
                            <i class="fas fa-arrow-circle-right"></i>
                        </RouterLink>
                    </div>
                </div>

                <div class="col-lg-3 col-6">
                    <div class="small-box text-bg-info">
                        <div class="inner">
                            <h3>{{ testsCount ?? "—" }}</h3>
                            <p>Tests</p>
                        </div>
                        <i class="small-box-icon fas fa-vial"></i>
                        <RouterLink
                            :to="{ name: 'Tests' }"
                            class="small-box-footer link-light link-underline-opacity-0 link-underline-opacity-50-hover"
                        >
                            Manage tests
                            <i class="fas fa-arrow-circle-right"></i>
                        </RouterLink>
                    </div>
                </div>

                <div class="col-lg-3 col-6">
                    <div class="small-box text-bg-success">
                        <div class="inner">
                            <h3 class="fs-4">{{ roleLabel }}</h3>
                            <p>Account role</p>
                        </div>
                        <i class="small-box-icon fas fa-user-shield"></i>
                        <RouterLink
                            :to="{ name: 'Profile' }"
                            class="small-box-footer link-light link-underline-opacity-0 link-underline-opacity-50-hover"
                        >
                            View account
                            <i class="fas fa-arrow-circle-right"></i>
                        </RouterLink>
                    </div>
                </div>

                <div class="col-lg-3 col-6">
                    <div class="small-box text-bg-warning">
                        <div class="inner">
                            <h3 class="fs-4">Active</h3>
                            <p>Session status</p>
                        </div>
                        <i class="small-box-icon fas fa-shield-alt"></i>
                        <RouterLink
                            :to="{ name: 'Profile' }"
                            class="small-box-footer link-dark link-underline-opacity-0 link-underline-opacity-50-hover"
                        >
                            Security settings
                            <i class="fas fa-arrow-circle-right"></i>
                        </RouterLink>
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-lg-4">
                    <div class="card card-primary card-outline h-100">
                        <div class="card-body text-center">
                            <img
                                v-if="userImage"
                                :src="userImage"
                                class="profile-avatar rounded-circle shadow mb-3"
                                :alt="displayName"
                            />
                            <span
                                v-else
                                class="avatar-initials avatar-initials-xl mb-3"
                            >
                                {{ initials }}
                            </span>

                            <h3 class="h5 mb-1">{{ displayName }}</h3>
                            <p class="text-secondary text-truncate mb-4">
                                {{ displayEmail }}
                            </p>

                            <ul class="list-group list-group-flush mb-4 text-start">
                                <li
                                    class="list-group-item d-flex justify-content-between align-items-center px-0"
                                >
                                    <span class="text-secondary">Role</span>
                                    <span class="badge text-bg-primary">
                                        {{ roleLabel }}
                                    </span>
                                </li>
                                <li
                                    class="list-group-item d-flex justify-content-between align-items-center px-0"
                                >
                                    <span class="text-secondary">
                                        Account status
                                    </span>
                                    <span class="badge text-bg-success">
                                        Active
                                    </span>
                                </li>
                                <li
                                    class="list-group-item d-flex justify-content-between align-items-center px-0"
                                >
                                    <span class="text-secondary">Session</span>
                                    <span class="text-body-secondary">
                                        Secure
                                    </span>
                                </li>
                            </ul>

                            <div class="d-grid">
                                <RouterLink
                                    :to="{ name: 'Profile' }"
                                    class="btn btn-primary"
                                >
                                    <i class="fas fa-user-edit me-2"></i>
                                    Edit profile
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-8">
                    <div class="card h-100">
                        <div
                            class="card-header d-flex align-items-center justify-content-between"
                        >
                            <h3 class="card-title mb-0">Quick actions</h3>
                            <span class="badge text-bg-secondary">Shortcuts</span>
                        </div>
                        <div class="card-body">
                            <div class="row g-3">
                                <div
                                    v-for="action in quickActions"
                                    :key="action.title"
                                    class="col-sm-6"
                                >
                                    <RouterLink
                                        :to="action.to"
                                        class="quick-action d-flex align-items-center gap-3 h-100 p-3 rounded-3 border text-decoration-none"
                                    >
                                        <span
                                            class="quick-action-icon flex-shrink-0"
                                            :class="action.iconBg"
                                        >
                                            <i :class="action.icon"></i>
                                        </span>
                                        <span class="overflow-hidden">
                                            <span
                                                class="d-block fw-semibold text-body text-truncate"
                                            >
                                                {{ action.title }}
                                            </span>
                                            <small
                                                class="d-block text-secondary text-truncate"
                                            >
                                                {{ action.description }}
                                            </small>
                                        </span>
                                    </RouterLink>
                                </div>
                            </div>

                            <hr class="my-4" />

                            <div
                                class="d-flex flex-wrap align-items-center justify-content-between gap-2"
                            >
                                <div class="text-secondary small">
                                    <i class="fas fa-lock me-2 text-success"></i>
                                    Your session is protected with
                                    token-based authentication.
                                </div>
                                <RouterLink
                                    :to="{ name: 'Profile' }"
                                    class="btn btn-sm btn-outline-primary"
                                >
                                    Security settings
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useUserStore } from "@/stores/user";
import { apiGetStudentsWithDetails } from "@/functions/api/student";
import { apiGetTestsWithDetails } from "@/functions/api/test";

const userStore = useUserStore();

const studentsCount = ref(null);
const testsCount = ref(null);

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

const roleLabel = computed(() => {
    const labels = {
        _ADMINISTRATOR_: "Administrator",
        _DOCUMENT_CONTROLLER_: "Document Controller",
    };
    return labels[userStore.level] || "Member";
});

const quickActions = [
    {
        title: "Manage students",
        description: "Register, update or remove students",
        icon: "fas fa-users",
        iconBg: "bg-primary-subtle text-primary",
        to: { name: "Students" },
    },
    {
        title: "Manage tests",
        description: "Create and maintain test records",
        icon: "fas fa-vial",
        iconBg: "bg-info-subtle text-info",
        to: { name: "Tests" },
    },
    {
        title: "Update profile",
        description: "Change your photo and password",
        icon: "fas fa-user-edit",
        iconBg: "bg-success-subtle text-success",
        to: { name: "Profile" },
    },
    {
        title: "Sign out",
        description: "End your current secure session",
        icon: "fas fa-sign-out-alt",
        iconBg: "bg-danger-subtle text-danger",
        to: { name: "auth.signout" },
    },
];

onMounted(async () => {
    try {
        const [studentsResponse, testsResponse] = await Promise.all([
            apiGetStudentsWithDetails(),
            apiGetTestsWithDetails(),
        ]);
        studentsCount.value = studentsResponse.data.students?.length ?? 0;
        testsCount.value = testsResponse.data.tests?.length ?? 0;
    } catch {
        // Keep the placeholders when the API is unavailable.
    }
});
</script>
