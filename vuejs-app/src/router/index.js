import ResetPassword from "@/components/auth/ResetPassword.vue";
import SetNewPassword from "@/components/auth/SetNewPassword.vue";
import Signin from "@/components/auth/Signin.vue";
import Signout from "@/components/auth/Signout.vue";
import Signup from "@/components/auth/Signup.vue";
import VerifyEmail from "@/components/auth/VerifyEmail.vue";
import Profile from "@/components/auth/Profile.vue";
import GoogleOAuth from "@/components/google-oauth/GoogleOAuth.vue";
import Dashboard from "@/components/pages/Dashboard.vue";
import Test from "@/components/pages/Test.vue";
import Student from "@/components/pages/Student.vue";

import Navbar from "@/components/includes/Navbar.vue";
import Sidebar from "@/components/includes/Sidebar.vue";
import Footer from "@/components/includes/Footer.vue";

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "auth.signin",
            component: Signin,
            meta: { guarded: false, title: "Sign in" },
        },
        {
            path: "/signout",
            name: "auth.signout",
            component: Signout,
            meta: { title: "Sign out" },
            // This route has no guarded meta because it use for both authenticated and unauthenticated users.
            // The authentication state will be handled in the SignOut component.
        },
        {
            path: "/signup",
            name: "auth.signup",
            component: Signup,
            meta: { guarded: false, title: "Sign up" },
        },
        {
            path: "/verify/email",
            name: "auth.verify.email",
            component: VerifyEmail,
            meta: { guarded: false, title: "Verify email" },
        },
        {
            path: "/reset-password",
            name: "auth.reset-password",
            component: ResetPassword,
            meta: { guarded: false, title: "Reset password" },
        },
        {
            path: "/set-new-password",
            name: "auth.set-new-password",
            component: SetNewPassword,
            meta: { guarded: false, title: "Set new password" },
        },
        {
            path: "/google/oauth/callback",
            name: "auth.google.oauth.callback",
            component: GoogleOAuth,
            meta: { guarded: false, title: "Google sign in" },
        },
        {
            path: "/profile",
            name: "Profile",
            components: {
                navbar: Navbar,
                sidebar: Sidebar,
                footer: Footer,
                default: Profile,
            },
            meta: { guarded: true, title: "Profile" },
        },
        {
            path: "/dashboard",
            name: "dashboard",
            components: {
                navbar: Navbar,
                sidebar: Sidebar,
                footer: Footer,
                default: Dashboard,
            },
            meta: { guarded: true, title: "Dashboard" },
        },
        {
            path: "/tests",
            name: "Tests",
            components: {
                navbar: Navbar,
                sidebar: Sidebar,
                footer: Footer,
                default: Test,
            },
            meta: { guarded: true, title: "Tests" },
        },
        {
            path: "/students",
            name: "Students",
            components: {
                navbar: Navbar,
                sidebar: Sidebar,
                footer: Footer,
                default: Student,
            },
            meta: { guarded: true, title: "Students" },
        },
        {
            path: "/:pathMatch(.*)*",
            redirect: "/dashboard",
        },
    ],
});

router.afterEach((to) => {
    document.title = to.meta.title
        ? `${to.meta.title} | Chat System`
        : "Chat System";
});

export default router;
