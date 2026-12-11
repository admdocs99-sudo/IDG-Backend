<template>
    <div class="app-content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h3 class="mb-0">Tests</h3>
                </div>
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-end">
                        <li class="breadcrumb-item">
                            <router-link :to="{ name: 'dashboard' }"
                                >Dashboard</router-link
                            >
                        </li>
                        <li class="breadcrumb-item active">Tests</li>
                    </ol>
                </div>
            </div>
        </div>
    </div>
    <div class="app-content">
        <div class="container-fluid">
            <div class="row">
                <div class="col-12">
                    <table class="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>Name (Khmer)</th>
                                <th>Name (English)</th>
                                <th>Short Name</th>
                                <th>Created By</th>
                                <th>Updated By</th>
                                <th>
                                    Actions
                                    <button
                                        class="btn btn-sm btn-primary ms-2"
                                        @click="showModal()"
                                    >
                                        Add
                                    </button>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="test in tests" :key="test.id">
                                <td>{{ test.name_kh }}</td>
                                <td>{{ test.name_en }}</td>
                                <td>{{ test.short_name }}</td>
                                <td>
                                    {{ test.creator.name }}<br />{{
                                        test.created_at
                                    }}
                                </td>
                                <td>
                                    {{ test.updater.name }}<br />{{
                                        test.updated_at
                                    }}
                                </td>
                                <td>
                                    <button
                                        class="mx-1 btn btn-sm btn-info"
                                        @click="viewTest(test.id)"
                                    >
                                        View
                                    </button>
                                    <button
                                        class="mx-1 btn btn-sm btn-danger"
                                        @click="removeTest(test.id)"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
    <div
        class="modal fade"
        id="TEST-MODAL"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabindex="-1"
    >
        <div class="modal-dialog modal-md">
            <div class="modal-content">
                <form @submit.prevent="saveTest()">
                    <div class="modal-header">
                        <h5 class="modal-title">Test Management</h5>
                        <button
                            type="button"
                            class="btn-close"
                            aria-label="Close"
                            @click="hideModal()"
                        ></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Name (Khmer)</label>
                            <input
                                v-model="testObj.name_kh"
                                type="text"
                                class="form-control"
                                :class="{ 'is-invalid': !!testErrObj.name_kh }"
                            />
                            <div class="invalid-feedback">
                                {{ testErrObj.name_kh }}
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Name (English)</label>
                            <input
                                v-model="testObj.name_en"
                                type="text"
                                class="form-control"
                                :class="{ 'is-invalid': !!testErrObj.name_en }"
                            />
                            <div class="invalid-feedback">
                                {{ testErrObj.name_en }}
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label"
                                >Short Name (English)</label
                            >
                            <input
                                v-model="testObj.short_name"
                                type="text"
                                class="form-control"
                                :class="{
                                    'is-invalid': !!testErrObj.short_name,
                                }"
                            />
                            <div class="invalid-feedback">
                                {{ testErrObj.short_name }}
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer justify-content-between">
                        <button
                            type="button"
                            class="btn btn-secondary"
                            @click="hideModal()"
                        >
                            Cancel
                        </button>
                        <button type="submit" class="btn btn-primary">
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
<script setup>
import Swal from "sweetalert2";
import { ref, reactive, onMounted } from "vue";
import {
    apiGetTestsWithDetails,
    apiCreateTest,
    apiReadTest,
    apiUpdateTest,
    apiDeleteTest,
} from "@/functions/api/test";
import { CloseModal, LoadingModal, MessageModal } from "@/functions/swal";
import { showBsModal, hideBsModal } from "@/functions/modal";

const tests = ref([]);

const testObj = reactive({
    id: null,
    name_en: "",
    name_kh: "",
    short_name: "",
});
const testErrObj = reactive({
    name_en: "",
    name_kh: "",
    short_name: "",
});

const defaultTestObj = JSON.parse(JSON.stringify(testObj));
const defaultTestErrObj = JSON.parse(JSON.stringify(testErrObj));

function resetAllState() {
    Object.assign(testObj, defaultTestObj);
    Object.assign(testErrObj, defaultTestErrObj);
}

onMounted(async () => {
    document
        .getElementById("TEST-MODAL")
        ?.addEventListener("hide.bs.modal", resetAllState);
    try {
        LoadingModal();
        await generateTests();
        return CloseModal();
    } catch (error) {
        return MessageModal({
            icon: "error",
            title: "Error",
            text: error.response?.data?.message || error.message,
        });
    }
});

async function generateTests() {
    const response = await apiGetTestsWithDetails();
    tests.value = response.data.tests;
}
async function saveTest() {
    try {
        LoadingModal();
        let response = null;
        if (testObj.id === null) {
            response = await apiCreateTest(testObj);
            onTestCreated(response.data.test);
        } else {
            response = await apiUpdateTest(testObj);
            onTestUpdated(response.data.test);
        }
        hideModal();
        return MessageModal({
            icon: "success",
            title: "Success",
            text: response.data.message,
        });
    } catch (error) {
        const { response } = error;
        if (!response) {
            return MessageModal({
                icon: "error",
                title: "Error",
                text: error.message,
            });
        }
        const { status, data } = response;
        if (status === 422) {
            Object.keys(testErrObj).forEach((key) => {
                testErrObj[key] = data.errors[key] ? data.errors[key][0] : "";
            });
            return CloseModal();
        }
        return MessageModal({
            icon: "error",
            title: "Error",
            text: data.message,
        });
    }
}
async function viewTest(id) {
    try {
        LoadingModal();
        const response = await apiReadTest(id);
        Object.assign(testObj, response.data.test);
        showModal();
        return CloseModal();
    } catch (error) {
        return MessageModal({
            icon: "error",
            title: "Error",
            text: error.response?.data?.message || error.message,
        });
    }
}
async function removeTest(id) {
    Swal.fire({
        title: "Want to delete the test ?",
        text: "Please make a confirmation.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        confirmButtonText: "Yes, Delete it.",
    }).then(async (sw) => {
        if (sw.isConfirmed) {
            try {
                LoadingModal();
                const response = await apiDeleteTest(id);
                onTestDeleted(response.data.test);
                return MessageModal({
                    icon: "success",
                    title: "Success",
                    text: response.data.message,
                });
            } catch (error) {
                return MessageModal({
                    icon: "error",
                    title: "Error",
                    text: error.response?.data?.message || error.message,
                });
            }
        }
    });
}

function hideModal() {
    hideBsModal("#TEST-MODAL");
}
function showModal() {
    showBsModal("#TEST-MODAL");
}

const onTestCreated = (test) => {
    tests.value = [...tests.value, test];
};
const onTestUpdated = (test) => {
    tests.value = tests.value.map((obj) => (obj.id !== test.id ? obj : test));
};
const onTestDeleted = (test) => {
    tests.value = tests.value.filter((obj) => obj.id !== test.id);
};
</script>
