import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { initialize as initializeAdminLTE } from "admin-lte";

import { createApp, nextTick } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import axios from "axios";
import App from "./App.vue";
import router from "./router";
import { useUserStore } from "@/stores/user";
import { apiVerify } from "@/functions/api/auth";

const app = createApp(App);

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);
app.use(pinia);

// AdminLTE wires up its layout plugins against the DOM. Re-run that setup after
// every navigation so the sidebar, colour mode and fullscreen controls keep
// working when Vue swaps layouts.
router.afterEach(async () => {
    await nextTick();
    initializeAdminLTE();
});

app.use(router);
app.mount("#app");

const userStore = useUserStore();

// Laravel treats requests as API requests when they ask for JSON. This makes
// authentication errors return 401 JSON instead of attempting an HTML redirect.
axios.defaults.headers.common.Accept = "application/json";

axios.interceptors.request.use((config) => {
    const token = userStore.getSanctumToken();
    if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            error.message = `Unable to reach the API server (${import.meta.env.VITE_APP_API_URL}). Make sure the backend is running.`;
        }
        return Promise.reject(error);
    }
);

router.beforeEach(async (to, from) => {
    const { guarded } = to.meta;
    if (guarded === undefined) {
        // if the route is not guarded, we don't need to verify the token
        return;
    }

    try {
        const token = userStore.getSanctumToken();
        const response = await apiVerify(token);
        const { data } = response;
        userStore.setState(data.user);
    } catch (error) {
        if (error.response && error.response.status === 401) {
            userStore.reset();
        }
    }

    if (guarded && !userStore.isAuthenticated) {
        // if the route is guarded and the user is not authenticated, redirect to signin page
        return { name: "auth.signin" };
    }
    if (!guarded && userStore.isAuthenticated) {
        // if the route is guarded and the user is authenticated, redirect to dashboard page
        return { name: "dashboard" };
    }
});
