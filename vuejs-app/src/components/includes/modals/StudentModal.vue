<template>
    <div
        class="modal fade"
        id="STUDENT-MODAL"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabindex="-1"
    >
        <div class="modal-dialog modal-xl">
            <form>
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Student Management</h5>
                        <button
                            type="button"
                            class="btn-close"
                            aria-label="Close"
                            @click="hideModal"
                        ></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="row">
                                    <div class="col-lg-3"></div>
                                    <div class="col-lg-9">
                                        <div class="row">
                                            <div class="mb-3 col-lg-6">
                                                <label class="form-label"
                                                    >Name (Khmer)</label
                                                >
                                                <input
                                                    v-model="studentObj.name_kh"
                                                    type="text"
                                                    class="form-control"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.name_kh,
                                                    }"
                                                />
                                                <div class="invalid-feedback">
                                                    {{ studentErrObj.name_kh }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-6">
                                                <label class="form-label"
                                                    >Name (Latin)</label
                                                >
                                                <input
                                                    v-model="studentObj.name_en"
                                                    type="text"
                                                    class="form-control"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.name_en,
                                                    }"
                                                />
                                                <div class="invalid-feedback">
                                                    {{ studentErrObj.name_en }}
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="mb-3 col-lg-4">
                                                <label class="form-label"
                                                    >Gender</label
                                                >
                                                <select
                                                    v-model="
                                                        studentObj.gender_id
                                                    "
                                                    class="form-select"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.gender_id,
                                                    }"
                                                >
                                                    <option
                                                        v-for="{
                                                            id,
                                                            gd_kh_full,
                                                        } in genders"
                                                        :key="id"
                                                        :value="id"
                                                    >
                                                        {{ gd_kh_full }}
                                                    </option>
                                                </select>
                                                <div class="invalid-feedback">
                                                    {{
                                                        studentErrObj.gender_id
                                                    }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-4">
                                                <label class="form-label"
                                                    >Date of Birth</label
                                                >
                                                <VueDatePicker
                                                    v-model="studentObj.dob"
                                                    :formats="{
                                                        input: 'dd-MM-yyyy',
                                                    }"
                                                    model-type="dd-MM-yyyy"
                                                    :time-config="{
                                                        enableTimePicker: false,
                                                    }"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.dob,
                                                    }"
                                                />
                                                <div
                                                    class="invalid-feedback"
                                                    :class="{
                                                        'd-block':
                                                            !!studentErrObj.dob,
                                                    }"
                                                >
                                                    {{ studentErrObj.dob }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-4">
                                                <label class="form-label"
                                                    >Phone Number</label
                                                >
                                                <div class="input-group">
                                                    <input
                                                        v-model="
                                                            studentObj.phone
                                                        "
                                                        type="text"
                                                        class="form-control"
                                                        :class="{
                                                            'is-invalid':
                                                                !!studentErrObj.phone,
                                                        }"
                                                    />
                                                    <span
                                                        class="input-group-text"
                                                    >
                                                        <i
                                                            class="fas fa-phone"
                                                        ></i>
                                                    </span>
                                                    <div
                                                        class="invalid-feedback"
                                                    >
                                                        {{
                                                            studentErrObj.phone
                                                        }}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="mb-3 col-lg-4">
                                                <label class="form-label"
                                                    >Ethnicity</label
                                                >
                                                <select
                                                    v-model="
                                                        studentObj.ethnicity_id
                                                    "
                                                    class="form-select"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.ethnicity_id,
                                                    }"
                                                >
                                                    <option
                                                        v-for="{
                                                            id,
                                                            eth_kh,
                                                        } in ethnicities"
                                                        :key="id"
                                                        :value="id"
                                                    >
                                                        {{ eth_kh }}
                                                    </option>
                                                </select>
                                                <div class="invalid-feedback">
                                                    {{
                                                        studentErrObj.ethnicity_id
                                                    }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-4">
                                                <label class="form-label"
                                                    >Nationality</label
                                                >
                                                <select
                                                    v-model="
                                                        studentObj.nationality_id
                                                    "
                                                    class="form-select"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.nationality_id,
                                                    }"
                                                >
                                                    <option
                                                        v-for="{
                                                            id,
                                                            nat_kh,
                                                        } in nationalities"
                                                        :key="id"
                                                        :value="id"
                                                    >
                                                        {{ nat_kh }}
                                                    </option>
                                                </select>
                                                <div class="invalid-feedback">
                                                    {{
                                                        studentErrObj.nationality_id
                                                    }}
                                                </div>
                                            </div>
                                            <div class="mb-3 col-lg-4">
                                                <label class="form-label"
                                                    >Religion</label
                                                >
                                                <select
                                                    v-model="
                                                        studentObj.religion_id
                                                    "
                                                    class="form-select"
                                                    :class="{
                                                        'is-invalid':
                                                            !!studentErrObj.religion_id,
                                                    }"
                                                >
                                                    <option
                                                        v-for="{
                                                            id,
                                                            rel_kh,
                                                        } in religions"
                                                        :key="id"
                                                        :value="id"
                                                    >
                                                        {{ rel_kh }}
                                                    </option>
                                                </select>
                                                <div class="invalid-feedback">
                                                    {{
                                                        studentErrObj.religion_id
                                                    }}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12">
                                <h6 class="fw-bold mt-2">
                                    Place of Birth (POB)
                                </h6>
                                <div class="row">
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label"
                                            >Province / Capital</label
                                        >
                                        <select
                                            v-model="studentObj.pob_province_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.pob_province_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in provinces"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.pob_province_id }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label"
                                            >District / Municipality /
                                            City</label
                                        >
                                        <select
                                            v-model="studentObj.pob_district_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.pob_district_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in pobDistricts"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.pob_district_id }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label"
                                            >Commune / Sangkat</label
                                        >
                                        <select
                                            v-model="studentObj.pob_commune_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.pob_commune_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in pobCommunes"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.pob_commune_id }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label">Village</label>
                                        <select
                                            v-model="studentObj.pob_village_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.pob_village_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in pobVillages"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.pob_village_id }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12">
                                <h6 class="fw-bold mt-2">
                                    Current Address (POR)
                                </h6>
                                <div class="row">
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label"
                                            >Province / Capital</label
                                        >
                                        <select
                                            v-model="studentObj.por_province_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.por_province_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in provinces"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.por_province_id }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label"
                                            >District / Municipality /
                                            City</label
                                        >
                                        <select
                                            v-model="studentObj.por_district_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.por_district_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in porDistricts"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.por_district_id }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label"
                                            >Commune / Sangkat</label
                                        >
                                        <select
                                            v-model="studentObj.por_commune_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.por_commune_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in porCommunes"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.por_commune_id }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-3">
                                        <label class="form-label">Village</label>
                                        <select
                                            v-model="studentObj.por_village_id"
                                            class="form-select"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.por_village_id,
                                            }"
                                        >
                                            <option :value="null">
                                                ---none---
                                            </option>
                                            <option
                                                v-for="{
                                                    id,
                                                    name_kh,
                                                } in porVillages"
                                                :key="id"
                                                :value="id"
                                            >
                                                {{ name_kh }}
                                            </option>
                                        </select>
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.por_village_id }}
                                        </div>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="mb-3 col-lg-6">
                                        <label class="form-label"
                                            >House Number</label
                                        >
                                        <input
                                            v-model="studentObj.home_no"
                                            type="text"
                                            class="form-control"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.home_no,
                                            }"
                                        />
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.home_no }}
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-6">
                                        <label class="form-label"
                                            >Street Number</label
                                        >
                                        <input
                                            v-model="studentObj.street_no"
                                            type="text"
                                            class="form-control"
                                            :class="{
                                                'is-invalid':
                                                    !!studentErrObj.street_no,
                                            }"
                                        />
                                        <div class="invalid-feedback">
                                            {{ studentErrObj.street_no }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer justify-content-between">
                        <button
                            type="button"
                            class="btn btn-secondary"
                            @click="hideModal"
                        >
                            Cancel
                        </button>
                        <button type="submit" class="btn btn-primary">
                            Save
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from "vue";
import { CloseModal, LoadingModal, MessageModal } from "@/functions/swal";
import {
    apiGetAllGenders,
    apiGetAllNationalities,
    apiGetAllEthnicities,
    apiGetAllReligions,
} from "@/functions/api/asset";
import {
    apiGetProvinces,
    apiGetDistrictsByProvince,
    apiGetCommunesByDistrict,
    apiGetVillagesByCommune,
} from "@/functions/api/geo";
import { VueDatePicker } from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import { showBsModal, hideBsModal } from "@/functions/modal";

const genders = ref([]);
const nationalities = ref([]);
const ethnicities = ref([]);
const religions = ref([]);

const provinces = ref([]);

const pobDistricts = ref([]);
const pobCommunes = ref([]);
const pobVillages = ref([]);

const porDistricts = ref([]);
const porCommunes = ref([]);
const porVillages = ref([]);

const studentObj = reactive({
    id: null,
    name_en: "",
    name_kh: "",
    dob: "",
    home_no: "",
    street_no: "",
    phone: "",
    photo: "",
    gender_id: 1,
    nationality_id: 1,
    ethnicity_id: 1,
    religion_id: 1,
    pob_province_id: null,
    pob_district_id: null,
    pob_commune_id: null,
    pob_village_id: null,
    por_province_id: null,
    por_district_id: null,
    por_commune_id: null,
    por_village_id: null,
});
const studentErrObj = reactive({
    name_en: "",
    name_kh: "",
    dob: "",
    home_no: "",
    street_no: "",
    phone: "",
    photo: "",
    gender_id: "",
    nationality_id: "",
    ethnicity_id: "",
    religion_id: "",
    pob_province_id: "",
    pob_district_id: "",
    pob_commune_id: "",
    pob_village_id: "",
    por_province_id: "",
    por_district_id: "",
    por_commune_id: "",
    por_village_id: "",
});

const defaultStudentObj = JSON.parse(JSON.stringify(studentObj));
const defaultStudentErrObj = JSON.parse(JSON.stringify(studentErrObj));

function resetAllState() {
    Object.assign(studentObj, defaultStudentObj);
    Object.assign(studentErrObj, defaultStudentErrObj);
}

onMounted(async () => {
    document
        .getElementById("STUDENT-MODAL")
        ?.addEventListener("hide.bs.modal", resetAllState);
    try {
        LoadingModal();
        await Promise.all([
            generateGenders(),
            generateNationalities(),
            generateEthnicities(),
            generateReligions(),
            generateProvinces(),
        ]);
        return CloseModal();
    } catch (error) {
        return MessageModal({
            icon: "error",
            title: "Error",
            text: error.response?.data?.message || error.message,
        });
    }
});

watch(
    () => studentObj.pob_province_id,
    async (nv) => {
        pobDistricts.value = [];
        if (nv) {
            const response = await generateDistrictsByProvince(nv);
            pobDistricts.value = response.data.districts;
        }
        if (!pobDistricts.value.find((d) => d.id === studentObj.pob_district_id)) {
            studentObj.pob_district_id = null;
        }
    }
);
watch(
    () => studentObj.pob_district_id,
    async (nv) => {
        pobCommunes.value = [];
        if (nv) {
            const response = await generateCommunesByDistrict(nv);
            pobCommunes.value = response.data.communes;
        }
        if (!pobCommunes.value.find((c) => c.id === studentObj.pob_commune_id)) {
            studentObj.pob_commune_id = null;
        }
    }
);
watch(
    () => studentObj.pob_commune_id,
    async (nv) => {
        pobVillages.value = [];
        if (nv) {
            const response = await generateVillagesByCommune(nv);
            pobVillages.value = response.data.villages;
        }
        if (!pobVillages.value.find((v) => v.id === studentObj.pob_village_id)) {
            studentObj.pob_village_id = null;
        }
    }
);

watch(
    () => studentObj.por_province_id,
    async (nv) => {
        porDistricts.value = [];
        if (nv) {
            const response = await generateDistrictsByProvince(nv);
            porDistricts.value = response.data.districts;
        }
        if (!porDistricts.value.find((d) => d.id === studentObj.por_district_id)) {
            studentObj.por_district_id = null;
        }
    }
);
watch(
    () => studentObj.por_district_id,
    async (nv) => {
        porCommunes.value = [];
        if (nv) {
            const response = await generateCommunesByDistrict(nv);
            porCommunes.value = response.data.communes;
        }
        if (!porCommunes.value.find((c) => c.id === studentObj.por_commune_id)) {
            studentObj.por_commune_id = null;
        }
    }
);
watch(
    () => studentObj.por_commune_id,
    async (nv) => {
        porVillages.value = [];
        if (nv) {
            const response = await generateVillagesByCommune(nv);
            porVillages.value = response.data.villages;
        }
        if (!porVillages.value.find((v) => v.id === studentObj.por_village_id)) {
            studentObj.por_village_id = null;
        }
    }
);

async function generateGenders() {
    const response = await apiGetAllGenders();
    genders.value = response.data.genders;
}
async function generateNationalities() {
    const response = await apiGetAllNationalities();
    nationalities.value = response.data.nationalities;
}
async function generateEthnicities() {
    const response = await apiGetAllEthnicities();
    ethnicities.value = response.data.ethnicities;
}
async function generateReligions() {
    const response = await apiGetAllReligions();
    religions.value = response.data.religions;
}
async function generateProvinces() {
    const response = await apiGetProvinces();
    provinces.value = response.data.provinces;
}
async function generateDistrictsByProvince(id) {
    const response = await apiGetDistrictsByProvince(id);
    return response;
}
async function generateCommunesByDistrict(id) {
    const response = await apiGetCommunesByDistrict(id);
    return response;
}
async function generateVillagesByCommune(id) {
    const response = await apiGetVillagesByCommune(id);
    return response;
}

const showModal = () => showBsModal("#STUDENT-MODAL");
const hideModal = () => hideBsModal("#STUDENT-MODAL");

defineExpose({
    showModal,
    hideModal,
});
</script>
